-- Creates the bookings table. Run it with: npm run db:setup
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
  inspo text not null default '',
  date date not null,
  time time not null,
  name text not null,
  contact text not null,
  notes text not null
);

-- Inspo photos, added after the first version. On a new table these add
-- the columns; on an older one they bring it up to date.
alter table bookings add column if not exists photo bytea;
alter table bookings add column if not exists photo_type text;

-- inspo held a link before photo uploads. The app no longer writes it, so it
-- needs a default. It can be dropped once no deployed version uses it.
alter table bookings alter column inspo set default '';
