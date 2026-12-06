import { createBrowserRouter, type RouteObject } from "react-router";

import { RootLayout } from "@/components/RootLayout";
import { RequireAuth } from "@/components/RequireAuth";
import { NotFound } from "@/components/NotFound";
import { RouteError } from "@/components/RouteError";
import { LegacyAuthRedirect } from "@/components/LegacyAuthRedirect";
import { Index } from "@/pages/Index";
import { AuthPage } from "@/pages/Auth";
import { Dashboard } from "@/pages/Dashboard";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Index /> },
      { path: "sign-in", element: <AuthPage mode="signin" /> },
      { path: "sign-up", element: <AuthPage mode="signup" /> },
      // Old URL (/auth and /auth?mode=signup) kept working for existing links.
      { path: "auth", element: <LegacyAuthRedirect /> },
      {
        // Client-only gate: the Supabase session lives in browser storage.
        element: <RequireAuth />,
        children: [{ path: "app", element: <Dashboard /> }],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
