-- Skills Learning Tracker — initial schema
-- Paste this into the Supabase Studio SQL editor (Project > SQL Editor > New query) and run it once.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists skills (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid not null references auth.users (id) on delete cascade,
  name               text not null,
  color              text not null,
  goal_type          text check (goal_type in ('weekly', 'total')),
  goal_target_hours  numeric,
  current_streak     int not null default 0,
  longest_streak     int not null default 0,
  created_at         timestamptz not null default now()
);

create table if not exists sessions (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid not null references auth.users (id) on delete cascade,
  skill_id           uuid not null references skills (id) on delete cascade,
  duration_minutes   int not null check (duration_minutes > 0),
  date               date not null,
  notes              text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Indexes — cover the heatmap query and the streak/skill-detail queries
-- ---------------------------------------------------------------------------

create index if not exists sessions_user_date_idx on sessions (user_id, date);
create index if not exists sessions_user_skill_date_idx on sessions (user_id, skill_id, date);
create index if not exists skills_user_idx on skills (user_id);

-- ---------------------------------------------------------------------------
-- updated_at maintenance
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists sessions_set_updated_at on sessions;
create trigger sessions_set_updated_at
  before update on sessions
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Streak calculation — cached on skills, recalculated whenever a session
-- for that skill is inserted, updated, or deleted.
--
-- "Current streak" = consecutive calendar days with at least one logged
-- session, ending today or yesterday (a day isn't "broken" until it's over).
-- "Longest streak" = the longest such run across all history.
-- ---------------------------------------------------------------------------

create or replace function public.recalc_skill_streak(p_skill_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today   date := current_date;
  v_run     int := 0;
  v_longest int := 0;
  v_prev    date;
  v_latest  date;
  rec       record;
begin
  for rec in
    select distinct s.date
    from sessions s
    where s.skill_id = p_skill_id
    order by s.date asc
  loop
    if v_prev is null or rec.date = v_prev + 1 then
      v_run := v_run + 1;
    else
      v_run := 1;
    end if;

    if v_run > v_longest then
      v_longest := v_run;
    end if;

    v_prev := rec.date;
    v_latest := rec.date;
  end loop;

  update skills
  set current_streak = case
        when v_latest is not null and v_latest >= v_today - 1 then v_run
        else 0
      end,
      longest_streak = v_longest
  where id = p_skill_id;
end;
$$;

create or replace function public.trg_sessions_streak()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'DELETE' then
    perform public.recalc_skill_streak(old.skill_id);
    return old;
  elsif tg_op = 'UPDATE' then
    perform public.recalc_skill_streak(new.skill_id);
    if new.skill_id is distinct from old.skill_id then
      perform public.recalc_skill_streak(old.skill_id);
    end if;
    return new;
  else
    perform public.recalc_skill_streak(new.skill_id);
    return new;
  end if;
end;
$$;

drop trigger if exists sessions_streak_trigger on sessions;
create trigger sessions_streak_trigger
  after insert or update or delete on sessions
  for each row execute function public.trg_sessions_streak();

-- ---------------------------------------------------------------------------
-- Row Level Security — every row is scoped to its owning user
-- ---------------------------------------------------------------------------

alter table skills enable row level security;
alter table sessions enable row level security;

drop policy if exists "skills_select_own" on skills;
create policy "skills_select_own" on skills
  for select using (auth.uid() = user_id);

drop policy if exists "skills_insert_own" on skills;
create policy "skills_insert_own" on skills
  for insert with check (auth.uid() = user_id);

drop policy if exists "skills_update_own" on skills;
create policy "skills_update_own" on skills
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "skills_delete_own" on skills;
create policy "skills_delete_own" on skills
  for delete using (auth.uid() = user_id);

drop policy if exists "sessions_select_own" on sessions;
create policy "sessions_select_own" on sessions
  for select using (auth.uid() = user_id);

drop policy if exists "sessions_insert_own" on sessions;
create policy "sessions_insert_own" on sessions
  for insert with check (auth.uid() = user_id);

drop policy if exists "sessions_update_own" on sessions;
create policy "sessions_update_own" on sessions
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "sessions_delete_own" on sessions;
create policy "sessions_delete_own" on sessions
  for delete using (auth.uid() = user_id);
