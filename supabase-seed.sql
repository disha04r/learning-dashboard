-- Run this in your Supabase SQL editor to set up the courses table

create table if not exists public.courses (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  progress    integer not null check (progress >= 0 and progress <= 100),
  icon_name   text not null default 'BookOpen',
  created_at  timestamptz default now()
);

-- Enable Row Level Security (recommended for production)
alter table public.courses enable row level security;

-- Allow public read access for demo purposes
-- In production, scope this to authenticated users only
create policy "Public read access" on public.courses
  for select using (true);

-- Seed data
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns',      75, 'Code2'),
  ('System Design Fundamentals',   42, 'Server'),
  ('TypeScript Mastery',           91, 'FileCode'),
  ('Node.js & REST APIs',          28, 'Webhook');


-- Learning Activity Table
create table if not exists public.learning_activity (
  id          uuid primary key default gen_random_uuid(),
  date        date not null unique,
  minutes_studied integer not null default 0
);

alter table public.learning_activity enable row level security;

create policy "Public read access" on public.learning_activity
  for select using (true);

-- Seed 84 days of activity data
insert into public.learning_activity (date, minutes_studied)
select
  current_date - (generate_series(0, 83)) as date,
  case
    when random() < 0.25 then 0
    when random() < 0.5  then floor(random() * 30 + 10)::int
    when random() < 0.75 then floor(random() * 60 + 30)::int
    else floor(random() * 120 + 60)::int
  end as minutes_studied
on conflict (date) do nothing;
