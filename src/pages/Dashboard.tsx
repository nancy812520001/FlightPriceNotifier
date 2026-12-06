import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Plane } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { useAuthUser } from "@/components/RequireAuth";

export function Dashboard() {
  const user = useAuthUser();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate("/sign-in", { replace: true });
  }

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <title>Dashboard — Flight Price Notifier</title>
      <div aria-hidden className="petal -top-24 right-1/4 h-72 w-72 bg-blush/60" />
      <div aria-hidden className="petal bottom-10 -left-24 h-80 w-80 bg-sage/20" />
      <header className="relative border-b border-white/60 bg-white/40 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Logo />
          <Button variant="outline" onClick={handleSignOut} className="shrink-0">
            <LogOut /> Sign out / 登出
          </Button>
        </div>
      </header>
      <main className="relative mx-auto max-w-3xl px-5 py-16">
        <div className="reveal is-visible">
          <h1 className="break-all text-4xl font-semibold text-foreground sm:text-5xl">Hi {user.email}</h1>
          <div className="glass mt-8 rounded-3xl border border-dashed border-blush p-10 text-center">
            <Plane className="mx-auto size-8 text-primary-glow" />
            <p className="mt-4 text-lg font-medium text-foreground">你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。</p>
            <p className="mt-2 text-sm text-muted-foreground">Your dashboard is coming soon. Route-subscription will be added in the next milestone.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
