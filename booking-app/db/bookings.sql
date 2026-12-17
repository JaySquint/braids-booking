-- Creates the bookings table. Run it once with: npm run db:setup
-- Running it again changes nothing.

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'declined')),
  style text not null,
  size text not null,
  length text not null,
  hair text not null,
  prep text[] not null,
  inspo text not null,
  date date not null,
  time time not null,
  name text not null,
  contact text not null,
  notes text not null
);
