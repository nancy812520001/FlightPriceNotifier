import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Plane } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({ meta: [{ title: "Dashboard — Flight Price Notifier" }] }),
  component: AppPage,
});

function AppPage() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Logo />
          <Button variant="outline" onClick={handleSignOut} className="shrink-0">
            <LogOut /> Sign out / 登出
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-16">
        <div className="reveal is-visible">
          <h1 className="break-all text-3xl font-bold text-foreground sm:text-4xl">Hi {user.email}</h1>
          <div className="mt-8 rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-8 text-center">
            <Plane className="mx-auto size-8 text-primary-glow" />
            <p className="mt-4 text-lg font-medium text-foreground">你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。</p>
            <p className="mt-2 text-sm text-muted-foreground">Your dashboard is coming soon. Route-subscription will be added in the next milestone.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
