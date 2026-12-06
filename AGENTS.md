## Project rules
- Sign-in lives at /sign-in and /sign-up; signed-in pages go behind RequireAuth in src/router.tsx (client-only gate). Why: session is in browser storage.
- Component files use PascalCase.tsx. Why: course convention the user follows.
- Multi-table reads go through database RPC functions, reusing existing ones first. Why: user's Supabase practice.
