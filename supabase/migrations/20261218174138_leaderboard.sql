-- Shamrock Shred leaderboard. Run once in the Supabase SQL Editor.
-- Anyone (the public anon key) can read scores and add new ones; nobody can edit or delete them.
create table public.scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 16),
  score integer not null check (score between 0 and 1000000),
  distance integer not null check (distance between 0 and 1000000),
  seed text check (char_length(seed) <= 32),
  created_at timestamptz not null default now()
);
alter table public.scores enable row level security;
create policy "anyone can read scores" on public.scores for select to anon using (true);
create policy "anyone can add a score" on public.scores for insert to anon with check (true);
grant select, insert on public.scores to anon;
create index scores_score_idx on public.scores (score desc);
