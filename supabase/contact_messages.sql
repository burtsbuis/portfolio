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
