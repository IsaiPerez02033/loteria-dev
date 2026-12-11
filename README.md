# 🫘 Lotería Dev

Lotería mexicana **multijugador en tiempo real** con 24 cartas originales de cultura dev.
Hecho con **Supabase Realtime** en 90 min para la Supabase Builder Day CDMX.

- Sin host y sin cron: cualquiera que abra el link entra al juego activo.
- El cantor se **calcula**: `n = floor((now - started_at) / 8s)`, cartas cantadas = `deck[0..n]`. Cliente y servidor calculan lo mismo; el cliente sincroniza su reloj con `server_now` de `/api/game`.
- Toda la lógica sensible vive en **funciones SQL** (`get_game`, `join_game`, `claim_win`, security definer): Postgres valida el ¡LOTERÍA! con su propio reloj y un `update ... where winner_id is null` para que solo gane el primero. El cliente solo puede editar la columna `marked` de su propia tabla (RLS + column grants). Sin service role.
- Realtime: Postgres Changes (`games`, `players`) + Presence (contador "jugando ahora").
- `/host`: pantalla para proyectar con QR.

## Correr local
1. Crea un proyecto en Supabase y corre `supabase/schema.sql` en el SQL Editor.
2. Activa **Authentication > Providers > Anonymous Sign-Ins**.
3. `cp .env.example .env.local` y pon la URL y la llave publishable.
4. `npm i && npm run dev`

Stack: Next.js (App Router) · Tailwind · @supabase/supabase-js · @supabase/ssr · Vercel.
