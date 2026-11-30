-- Run once in the Supabase SQL editor.
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  work text not null,
  message text not null,
  inbox text not null
);

-- Only the server (service role key) can read or write. No public access.
alter table public.contact_messages enable row level security;

-- Resume download requests (email gate on the resume page)
create table if not exists public.resume_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null
);
alter table public.resume_requests enable row level security;
grant insert, select on public.contact_messages, public.resume_requests to service_role;
grant usage, select on all sequences in schema public to service_role;
notify pgrst, 'reload schema';
