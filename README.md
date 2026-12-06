# Pixel Perfect Replay

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/67c9f4bb-9b25-45ce-9baa-e221573d1401).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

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
such as `/app` resolve client-side. On Vercel, set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` as environment variables (they are also read from `.env`).
