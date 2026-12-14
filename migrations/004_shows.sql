create table if not exists shows (
  id text primary key,
  show_date date not null,
  venue text not null,
  city text not null default '',
  ticket_url text not null default '',
  act text not null check (act in ('pierce', 'love_bucket')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists shows_date_idx on shows (show_date);

alter table shows enable row level security;

revoke all on table shows from public;

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke all on table shows from anon;
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    revoke all on table shows from authenticated;
  end if;
end $$;
