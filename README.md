# Flight Price Notifier

Set a route and a target price — get an email when the fare drops.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Architecture

This is a plain **Vite + React single-page app** (no SSR). Routing is client-side with
[React Router](https://reactrouter.com):

| URL | Page |
| --- | --- |
| `/` | Landing page |
| `/sign-in` | Sign in |
| `/sign-up` | Sign up |
| `/app` | Dashboard (signed-in users only; others are sent to `/sign-in`) |

Routes are defined in `src/router.tsx`; pages live in `src/pages/`.

## Build & deploy (Vercel)

```sh
npm run build   # static output in dist/
```

`vercel.json` rewrites every path that is not a real file to `/index.html`, so deep links
such as `/app` resolve client-side.

## Supabase

The app uses its own Supabase project for auth. The browser client in
`src/integrations/supabase/client.ts` reads two variables (see `.env`):

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | `https://<project-ref>.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | the project's `sb_publishable_…` key (browser-safe, RLS-gated) |

**On Vercel**, add both variables under Project Settings → Environment Variables
(Production and Preview), then redeploy. Vite inlines them at build time.
