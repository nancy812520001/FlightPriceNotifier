import { Link, useNavigate } from "react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/Logo";

type Mode = "signin" | "signup";

export function AuthPage({ mode }: { mode: Mode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const isSignup = mode === "signup";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const { error } = isSignup
      ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setError(error.message);
    const { data } = await supabase.auth.getSession();
    if (data.session) navigate("/app", { replace: true });
    else setError("請到信箱點擊確認連結後再登入。Check your email to confirm your account.");
  }

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <title>{isSignup ? "Sign up — Flight Price Notifier" : "Sign in — Flight Price Notifier"}</title>
      <div aria-hidden className="petal -top-20 left-1/4 h-72 w-72 bg-blush/70" />
      <div aria-hidden className="petal top-32 -right-24 h-80 w-80 bg-sky/80" />
      <div aria-hidden className="petal bottom-0 -left-16 h-72 w-96 bg-sage/25" />
      <header className="relative mx-auto max-w-6xl px-5 py-5"><Logo /></header>
      <main className="relative mx-auto flex max-w-md flex-col px-5 pt-10">
        <div className="reveal is-visible glass rounded-3xl border border-white/70 p-8">
          <h1 className="text-3xl font-semibold text-card-foreground">{isSignup ? "建立帳號 · Sign up" : "登入 · Sign in"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isSignup ? "用 email 註冊，開始追蹤機票價格。" : "歡迎回來，登入查看你的航線。"}
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password / 密碼</Label>
              <Input id="password" type="password" autoComplete={isSignup ? "new-password" : "current-password"} required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "請稍候…" : isSignup ? "Sign up / 註冊" : "Sign in / 登入"}
            </Button>
          </form>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            {isSignup ? "已經有帳號？" : "還沒有帳號？"}{" "}
            <button type="button" className="font-medium text-primary-glow hover:underline" onClick={() => { navigate(isSignup ? "/sign-in" : "/sign-up"); setError(null); }}>
              {isSignup ? "Sign in / 登入" : "Sign up / 註冊"}
            </button>
          </p>
        </div>
        <Link to="/" className="mt-6 text-center text-sm text-muted-foreground hover:text-foreground">← 回首頁</Link>
      </main>
    </div>
  );
}
