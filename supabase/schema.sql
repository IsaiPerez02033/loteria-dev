-- Lotería Dev: correr en Supabase > SQL Editor
create table if not exists games(
  id uuid primary key default gen_random_uuid(),
  deck int[] not null,
  started_at timestamptz not null default now(),
  winner_id uuid, winner_name text, finished_at timestamptz
);
create table if not exists players(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users,
  game_id uuid not null references games on delete cascade,
  name text not null, board int[] not null, marked int[] default '{}',
  created_at timestamptz default now(),
  unique(user_id, game_id)
);
create index if not exists games_active_idx on games(started_at) where winner_id is null;
alter table games enable row level security;
alter table players enable row level security;
create policy "read games" on games for select using (true);
create policy "read players" on players for select using (true);
create policy "insert own" on players for insert with check (auth.uid() = user_id);
create policy "update own" on players for update using (auth.uid() = user_id);
alter publication supabase_realtime add table games, players;
