create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  quote_number text generated always as (
    'SLS-Q-' || upper(substr(replace(id::text, '-', ''), 1, 8))
  ) stored unique,
  name text not null,
  company text not null default '',
  email text not null,
  phone text not null,
  service text not null,
  volume text not null default '',
  origin text not null default '',
  destination text not null default '',
  details text not null default '',
  locale text not null check (locale in ('en', 'ar')),
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed')),
  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'sent', 'failed')),
  notification_attempted_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists quote_requests_created_at_idx
  on public.quote_requests (created_at desc);

create index if not exists quote_requests_status_idx
  on public.quote_requests (status, created_at desc);

alter table public.quote_requests enable row level security;

revoke all on table public.quote_requests from anon, authenticated;
grant select, insert, update on table public.quote_requests to service_role;

comment on table public.quote_requests is
  'Customer quote requests. Access is restricted to the server-side service role.';
