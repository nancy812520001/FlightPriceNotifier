import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Plain client-side SPA: `vite build` emits static files to dist/.
// Deep links (e.g. /app) are served index.html by the rewrite in vercel.json.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  define: {
    // src/integrations/supabase/client.ts falls back to process.env when the VITE_* vars are
    // missing; there is no `process` in the browser, so give it an empty object instead.
    "process.env": {},
  },
  build: {
    outDir: "dist",
  },
});
