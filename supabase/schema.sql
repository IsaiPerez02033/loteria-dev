-- Lotería Dev: correr en Supabase > SQL Editor
-- Tablas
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
create index if not exists players_game_idx on players(game_id);

-- RLS: todos leen; cada quien solo marca SUS frijolitos
alter table games enable row level security;
alter table players enable row level security;
create policy "read games" on games for select using (true);
create policy "read players" on players for select using (true);
create policy "update own" on players for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- Solo la columna marked es editable desde el cliente (no puedes cambiar tu tabla)
revoke insert, update, delete on players from anon, authenticated;
revoke insert, update, delete on games from anon, authenticated;
grant update (marked) on players to authenticated;

alter publication supabase_realtime add table games, players;

-- Constantes del juego: 24 cartas x 8 s + 30 s de gracia = 222 s
-- Cartas cantadas al instante t
create or replace function public.called_count(p_started timestamptz, p_now timestamptz)
returns int language sql immutable as $$
  select case when p_now < p_started then 0
    else least(24, floor(extract(epoch from (p_now - p_started)) / 8)::int + 1) end
$$;

-- Juego activo (o crea uno). Lock para que no haya dos juegos a la vez.
create or replace function public.get_game()
returns json language plpgsql security definer set search_path = public as $$
declare g games;
begin
  perform pg_advisory_xact_lock(424242);
  select * into g from games
   where winner_id is null
     and now() < started_at + interval '222 seconds'
   order by started_at asc limit 1;
  if g.id is null then
    insert into games(deck, started_at)
    values ((select array_agg(i order by random()) from generate_series(0, 23) i),
            now() + interval '5 seconds')
    returning * into g;
  end if;
  return json_build_object('game', row_to_json(g),
    'server_now', floor(extract(epoch from clock_timestamp()) * 1000));
end $$;

-- Entrar al juego activo con tabla aleatoria de 16 cartas
create or replace function public.join_game(p_name text)
returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); r json; gid uuid; p players;
begin
  if uid is null then raise exception 'Sin sesión'; end if;
  r := get_game();
  gid := (r->'game'->>'id')::uuid;
  insert into players(user_id, game_id, name, board)
  values (uid, gid, coalesce(nullif(left(trim(p_name), 20), ''), 'Anónimo'),
          (select array_agg(i) from (select i from generate_series(0, 23) i order by random() limit 16) s))
  on conflict (user_id, game_id) do nothing;
  select * into p from players where user_id = uid and game_id = gid;
  return json_build_object('player', row_to_json(p), 'game', r->'game', 'server_now', r->'server_now');
end $$;

-- ¡LOTERÍA! Validado con el reloj del servidor; solo gana el primero
create or replace function public.claim_win(p_game uuid)
returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); g games; p players; n int;
begin
  if uid is null then return json_build_object('ok', false, 'error', 'Sin sesión'); end if;
  select * into g from games where id = p_game;
  if g.id is null then return json_build_object('ok', false, 'error', 'Juego no encontrado'); end if;
  if g.winner_id is not null then
    return json_build_object('ok', false, 'error', '¡Ya ganó ' || g.winner_name || '!');
  end if;
  select * into p from players where game_id = p_game and user_id = uid;
  if p.id is null then return json_build_object('ok', false, 'error', 'No estás jugando'); end if;
  n := called_count(g.started_at, clock_timestamp());
  if n = 0 or not (p.board <@ g.deck[1:n]) then
    return json_build_object('ok', false, 'error', '¡Te faltan cartas!');
  end if;
  update games set winner_id = uid, winner_name = p.name, finished_at = now()
   where id = p_game and winner_id is null
   returning * into g;
  if not found then return json_build_object('ok', false, 'error', '¡Alguien gritó primero!'); end if;
  return json_build_object('ok', true, 'game', row_to_json(g));
end $$;

revoke execute on function public.get_game() from public;
revoke execute on function public.join_game(text) from public;
revoke execute on function public.claim_win(uuid) from public;
grant execute on function public.get_game() to anon, authenticated;
grant execute on function public.join_game(text) to authenticated;
grant execute on function public.claim_win(uuid) to authenticated;
