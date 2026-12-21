# SLS quote API

This Supabase Edge Function is deliberately disabled until the project, verified sender, and anti-bot protection are configured. The static website must not contain the Supabase service-role key or Resend API key.

## What it provides

- Server-side validation of quote requests and allowed service names.
- Exact-origin CORS checks and a 16 KB request limit.
- Cloudflare Turnstile verification before accepting public submissions.
- Private quote storage with row-level security and server-generated `SLS-Q-XXXXXXXX` references.
- Resend notification to the operations inbox, with notification status stored on the quote.
- Idempotency through a client-generated request UUID.

## Setup after creating the Supabase project

1. Install the Supabase CLI and link this folder to the new project.
2. Apply the migration with `supabase db push`.
3. Configure and deploy `submit-quote` with `supabase functions deploy submit-quote`.
4. Add function secrets using the Supabase dashboard or `supabase secrets set`:
   - `SLS_ALLOWED_ORIGIN`: exact browser origin, without a path.
   - `QUOTE_INTAKE_ENABLED`: leave `false` until all services below are ready.
   - `SUPABASE_SERVICE_ROLE_KEY`: server-side only.
   - `RESEND_API_KEY`: server-side only.
   - `QUOTE_NOTIFY_EMAIL`: operations inbox.
   - `QUOTE_FROM_EMAIL`: sender on a domain verified with Resend.
   - `TURNSTILE_SECRET_KEY`: server-side Cloudflare Turnstile secret.
5. Add the public Edge Function URL and Turnstile site key to `website/assets/js/site-config.js`. These are public client configuration values; the secrets above never belong there.
6. Enable `QUOTE_INTAKE_ENABLED=true` only after the widget and keys are configured and tested.

Until then, the current WhatsApp/email quote flow remains active. Tracking and the client portal remain explicitly marked as demos until a real carrier/TMS feed and account model are selected.
