create table if not exists leads (
  id text primary key,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  town text not null,
  zip text,
  service text not null,
  symptoms text not null,
  notes text,
  source_page text,
  estimate_low integer,
  estimate_high integer
);

create index if not exists leads_created_at_idx on leads (created_at desc);
