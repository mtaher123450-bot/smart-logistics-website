type QuoteRequest = {
  requestId?: unknown;
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  volume?: unknown;
  origin?: unknown;
  destination?: unknown;
  details?: unknown;
  locale?: unknown;
  turnstileToken?: unknown;
};

type QuoteRecord = {
  quote_number: string;
  notification_status: string;
};

type TurnstileResponse = {
  success: boolean;
  hostname?: string;
  action?: string;
};

const runtime = globalThis as typeof globalThis & {
  Deno: {
    env: { get(name: string): string | undefined };
    serve(handler: (request: Request) => Response | Promise<Response>): void;
  };
};

const allowedServices = new Set([
  'Sea Freight',
  'Air Freight',
  'Land Freight',
  'Customs Clearance',
  'Shipping Agencies & Vessel Husbandry',
  'Warehousing',
  'Door to Door',
  'Project Cargo',
  'International Logistics'
]);

function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  origin: string,
  allowOrigin: boolean
): Response {
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8'
  });
  if (allowOrigin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'content-type');
    headers.set('Vary', 'Origin');
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function asText(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\0/g, '').trim() : '';
}

function validateQuote(input: QuoteRequest) {
  const quote = {
    request_id: asText(input.requestId),
    name: asText(input.name),
    company: asText(input.company),
    email: asText(input.email),
    phone: asText(input.phone),
    service: asText(input.service),
    volume: asText(input.volume),
    origin: asText(input.origin),
    destination: asText(input.destination),
    details: asText(input.details),
    locale: asText(input.locale)
  };
  const errors: Record<string, string> = {};

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(quote.request_id)) {
    errors.requestId = 'invalid';
  }
  if (quote.name.length < 2 || quote.name.length > 120) errors.name = 'invalid';
  if (quote.company.length > 160) errors.company = 'too_long';
  if (quote.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.email)) errors.email = 'invalid';
  if (quote.phone.length < 5 || quote.phone.length > 40) errors.phone = 'invalid';
  if (!allowedServices.has(quote.service)) errors.service = 'invalid';
  if (quote.volume.length > 100) errors.volume = 'too_long';
  if (quote.origin.length > 120) errors.origin = 'too_long';
  if (quote.destination.length > 120) errors.destination = 'too_long';
  if (quote.details.length > 400) errors.details = 'too_long';
  if (quote.locale !== 'en' && quote.locale !== 'ar') errors.locale = 'invalid';

  return { quote, errors };
}

async function verifyTurnstile(token: string, secret: string, expectedHost: string): Promise<boolean> {
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret, response: token })
  });
  if (!response.ok) throw new Error(`Turnstile verification failed with status ${response.status}.`);
  const result = await response.json() as TurnstileResponse;
  return result.success && result.hostname === expectedHost && result.action === 'quote_request';
}

async function setNotificationStatus(
  supabaseUrl: string,
  serviceRoleKey: string,
  requestId: string,
  status: 'sent' | 'failed'
): Promise<boolean> {
  const url = new URL(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/quote_requests`);
  url.searchParams.set('request_id', `eq.${requestId}`);
  try {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({ notification_status: status, notification_attempted_at: new Date().toISOString() })
    });
    if (!response.ok) console.error('Quote notification status update failed with status', response.status);
    return response.ok;
  } catch (error) {
    console.error('Quote notification status update failed.', error instanceof Error ? error.message : 'unknown error');
    return false;
  }
}

async function handleRequest(request: Request): Promise<Response> {
  const origin = request.headers.get('origin') ?? '';
  const allowedOrigin = runtime.Deno.env.get('SLS_ALLOWED_ORIGIN') ?? '';
  const originAllowed = Boolean(allowedOrigin) && origin === allowedOrigin;

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: originAllowed ? 204 : 403,
      headers: originAllowed ? {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'content-type',
        'Access-Control-Max-Age': '86400',
        'Vary': 'Origin'
      } : undefined
    });
  }
  if (!originAllowed) return jsonResponse(403, { error: 'origin_not_allowed' }, origin, false);
  if (request.method !== 'POST') return jsonResponse(405, { error: 'method_not_allowed' }, origin, true);
  if (runtime.Deno.env.get('QUOTE_INTAKE_ENABLED') !== 'true') {
    return jsonResponse(503, { error: 'quote_intake_not_configured' }, origin, true);
  }

  const supabaseUrl = runtime.Deno.env.get('SUPABASE_URL') ?? '';
  const serviceRoleKey = runtime.Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const resendApiKey = runtime.Deno.env.get('RESEND_API_KEY') ?? '';
  const notifyEmail = runtime.Deno.env.get('QUOTE_NOTIFY_EMAIL') ?? '';
  const fromEmail = runtime.Deno.env.get('QUOTE_FROM_EMAIL') ?? '';
  const turnstileSecret = runtime.Deno.env.get('TURNSTILE_SECRET_KEY') ?? '';
  if (!supabaseUrl || !serviceRoleKey || !resendApiKey || !notifyEmail || !fromEmail || !turnstileSecret) {
    return jsonResponse(503, { error: 'quote_service_not_configured' }, origin, true);
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 16_384) return jsonResponse(413, { error: 'request_too_large' }, origin, true);

  let input: QuoteRequest;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > 16_384) {
      return jsonResponse(413, { error: 'request_too_large' }, origin, true);
    }
    input = JSON.parse(raw) as QuoteRequest;
  } catch {
    return jsonResponse(400, { error: 'invalid_json' }, origin, true);
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return jsonResponse(400, { error: 'invalid_request' }, origin, true);
  }

  const { quote, errors } = validateQuote(input);
  if (Object.keys(errors).length) return jsonResponse(422, { error: 'validation_failed', fields: errors }, origin, true);

  const turnstileToken = asText(input.turnstileToken);
  if (!turnstileToken) return jsonResponse(422, { error: 'protection_required' }, origin, true);
  let verified: boolean;
  try {
    verified = await verifyTurnstile(turnstileToken, turnstileSecret, new URL(allowedOrigin).hostname);
  } catch (error) {
    console.error('Quote protection verification failed.', error instanceof Error ? error.message : 'unknown error');
    return jsonResponse(502, { error: 'protection_unavailable' }, origin, true);
  }
  if (!verified) return jsonResponse(422, { error: 'protection_failed' }, origin, true);

  const restBase = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/quote_requests`;
  const authHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`
  };
  const insertUrl = new URL(restBase);
  insertUrl.searchParams.set('on_conflict', 'request_id');
  const insertResponse = await fetch(insertUrl, {
    method: 'POST',
    headers: {
      ...authHeaders,
      'Content-Type': 'application/json',
      Prefer: 'resolution=ignore-duplicates,return=representation'
    },
    body: JSON.stringify(quote)
  });
  if (!insertResponse.ok) {
    console.error('Quote storage failed with status', insertResponse.status);
    return jsonResponse(502, { error: 'quote_storage_failed' }, origin, true);
  }

  let records = await insertResponse.json() as QuoteRecord[];
  if (!records.length) {
    const existingUrl = new URL(restBase);
    existingUrl.searchParams.set('request_id', `eq.${quote.request_id}`);
    existingUrl.searchParams.set('select', 'quote_number,notification_status');
    const existingResponse = await fetch(existingUrl, { headers: authHeaders });
    if (!existingResponse.ok) {
      console.error('Existing quote lookup failed with status', existingResponse.status);
      return jsonResponse(502, { error: 'quote_lookup_failed' }, origin, true);
    }
    records = await existingResponse.json() as QuoteRecord[];
  }
  const record = records[0];
  if (!record) return jsonResponse(502, { error: 'quote_record_unavailable' }, origin, true);
  if (record.notification_status === 'sent') {
    return jsonResponse(200, { quoteNumber: record.quote_number, notificationStatus: 'sent' }, origin, true);
  }

  const message = [
    `Quote request: ${record.quote_number}`,
    `Name: ${quote.name}`,
    `Company: ${quote.company || '-'}`,
    `Email: ${quote.email}`,
    `Phone: ${quote.phone}`,
    `Service: ${quote.service}`,
    `Volume: ${quote.volume || '-'}`,
    `Origin: ${quote.origin || '-'}`,
    `Destination: ${quote.destination || '-'}`,
    `Details: ${quote.details || '-'}`,
    `Language: ${quote.locale}`
  ].join('\n');

  let notificationSent=false;
  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendApiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: fromEmail,
        to: [notifyEmail],
        reply_to: quote.email,
        subject: `${record.quote_number} · Freight quote request`,
        text: message
      })
    });
    notificationSent=emailResponse.ok;
    if (!emailResponse.ok) console.error('Quote notification failed with status', emailResponse.status);
  } catch (error) {
    console.error('Quote notification request failed.', error instanceof Error ? error.message : 'unknown error');
  }

  if (!notificationSent) {
    await setNotificationStatus(supabaseUrl, serviceRoleKey, quote.request_id, 'failed');
    return jsonResponse(202, {
      quoteNumber: record.quote_number,
      notificationStatus: 'failed'
    }, origin, true);
  }

  const statusRecorded = await setNotificationStatus(supabaseUrl, serviceRoleKey, quote.request_id, 'sent');
  if (!statusRecorded) {
    console.error('Quote email was sent, but its notification status could not be recorded.');
    return jsonResponse(202, {
      quoteNumber: record.quote_number,
      notificationStatus: 'status_unconfirmed'
    }, origin, true);
  }
  return jsonResponse(201, { quoteNumber: record.quote_number, notificationStatus: 'sent' }, origin, true);
}

runtime.Deno.serve(async request => {
  try {
    return await handleRequest(request);
  } catch (error) {
    console.error('Quote submission failed unexpectedly.', error instanceof Error ? error.message : 'unknown error');
    const origin = request.headers.get('origin') ?? '';
    const allowedOrigin = runtime.Deno.env.get('SLS_ALLOWED_ORIGIN') ?? '';
    return jsonResponse(500, { error: 'internal_error' }, origin, Boolean(allowedOrigin) && origin === allowedOrigin);
  }
});
