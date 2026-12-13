create table if not exists login_attempts (
  id text primary key,
  attempt_key text not null,
  created_at timestamptz not null default now()
);

create index if not exists login_attempts_lookup_idx on login_attempts (attempt_key, created_at);
