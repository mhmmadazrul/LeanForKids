-- Lean for Kids: leaderboard table.
-- Supabase > SQL Editor > New query > paste all of this > Run.
-- If you change the PIN in config.js, change '2027' below too (3 places) and run it again.

create table if not exists public.lean_kids_scores (
  id         uuid primary key,
  game       smallint    not null check (game between 1 and 4),
  level      text        not null check (level in ('primary', 'secondary')),
  team       text        not null check (char_length(team) between 1 and 20),
  score      integer     not null check (score between 0 and 3000),
  created_at timestamptz not null default now()
);
create index if not exists lean_kids_scores_board on public.lean_kids_scores (game, level, score desc);

-- Only what the app needs: read, add, change a team name, remove.
alter table public.lean_kids_scores enable row level security;
revoke all on public.lean_kids_scores from anon, authenticated;
grant select, insert, delete on public.lean_kids_scores to anon;
grant update (team) on public.lean_kids_scores to anon;

drop policy if exists "Everyone can see scores"    on public.lean_kids_scores;
drop policy if exists "Games can add scores"       on public.lean_kids_scores;
drop policy if exists "Coordinator can rename"     on public.lean_kids_scores;
drop policy if exists "Coordinator can remove"     on public.lean_kids_scores;

create policy "Everyone can see scores" on public.lean_kids_scores for select to anon using (true);
create policy "Games can add scores"    on public.lean_kids_scores for insert to anon with check (true);

create policy "Coordinator can rename" on public.lean_kids_scores for update to anon
  using      ((select current_setting('request.headers', true)::json ->> 'x-coordinator-pin') = '2027')
  with check ((select current_setting('request.headers', true)::json ->> 'x-coordinator-pin') = '2027');
create policy "Coordinator can remove" on public.lean_kids_scores for delete to anon
  using      ((select current_setting('request.headers', true)::json ->> 'x-coordinator-pin') = '2027');
