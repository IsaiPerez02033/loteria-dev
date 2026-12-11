# Lotería Dev

**Mexican Lotería meets dev culture — real-time multiplayer bingo built with Supabase in 90 min.**

🎴 **Play:** https://loteria-dev.vercel.app · 📺 **Projector screen:** https://loteria-dev.vercel.app/host · 💻 **Code:** https://github.com/IsaiPerez02033/loteria-dev

Built at **Supabase Builder Day CDMX**. 24 original cards with original SVG illustrations (The Bug, The Friday Deploy, The Merge Conflict, The Intern who took down prod…). Everyone plays the same round at the same time; the first one to fill their 4×4 board and shout **¡Lotería!** wins. Fully bilingual (ES/EN), defaulting to your browser language.

## How it works

- **No host, no cron.** Each game stores `started_at` and a shuffled `deck int[24]`. The current card is *computed*: `n = floor((now - started_at) / 8s)`, called cards = `deck[0..n]`. Client and Postgres compute the same thing; the client syncs its clock with `server_now`.
- **Game logic lives in Postgres.** `get_game()`, `join_game(name)` and `claim_win(game_id)` are `security definer` SQL functions called via RPC. Postgres checks a win against its own clock, and `update … where winner_id is null` guarantees a single winner. No service-role key anywhere.
- **Locked-down RLS.** Everyone can read games and players; a player can only update the `marked` column of their own row (RLS + column-level grants). Trying to edit your board or crown yourself returns `permission denied`.
- **Supabase Realtime.** Postgres Changes on `games` and `players` push the winner and everyone's beans live, and Presence powers the "online" counter.
- **Anonymous Auth.** No sign-up: `signInAnonymously()` gives each player an identity.
- **Polish.** Synthesized sound effects (Web Audio) + haptics, optional `speechSynthesis` caller voice, confetti, auto-restart 10 s after a winner, and a `/host` view with a QR code for the stage.

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS v4 · `@supabase/supabase-js` · `@supabase/ssr` · Vercel.

## Run locally

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
2. Enable **Authentication → Sign In / Providers → Allow anonymous sign-ins** (and click *Save*).
3. `cp .env.example .env.local` and fill in your project URL and publishable (anon) key.
4. `npm install && npm run dev`

## Project layout

| Path | What |
| --- | --- |
| `supabase/schema.sql` | Tables, RLS, grants, Realtime publication and the game RPCs |
| `lib/game.ts` | Timing constants and the "computed caller" math |
| `lib/useGame.ts` | Clock sync, auto next-game, Realtime + Presence subscriptions |
| `lib/i18n.tsx` | ES/EN dictionary, card translations, language toggle |
| `components/CardArt.tsx` | The 24 original SVG illustrations |
| `components/GameScreen.tsx` | Landing + game screen (mobile first) |
| `app/host/page.tsx` | Projector view with QR |

---

## 🇲🇽 En español

**Lotería Dev** es la lotería mexicana de siempre, pero con cartas de cultura dev, multijugador y en tiempo real. Se hizo en 90 minutos para la **Supabase Builder Day CDMX**.

- **Sin host y sin cron:** la carta actual se calcula con la hora (`n = floor((now - started_at) / 8s)`), así que todos ven la misma carta sin que nadie "cante".
- **La lógica vive en Postgres:** unirse y gritar ¡Lotería! son funciones SQL (`security definer`). Postgres valida con su propio reloj y solo deja un ganador. No se usa la service role.
- **Seguridad:** con RLS y permisos por columna, cada jugador solo puede marcar sus frijolitos; no puede cambiar su tabla ni declararse ganador.
- **Supabase Realtime:** Postgres Changes para el ganador y los frijolitos de todos; Presence para el contador de "en línea".
- **Auth anónima:** entras solo con tu nombre.
- **Bilingüe:** botón ES/EN; por defecto usa el idioma de tu navegador.

### Correr local

1. Crea un proyecto en Supabase y corre `supabase/schema.sql` en el SQL Editor.
2. Activa **Authentication → Sign In / Providers → Allow anonymous sign-ins** y dale *Save*.
3. `cp .env.example .env.local` y pon la URL y la llave publishable.
4. `npm install && npm run dev`
