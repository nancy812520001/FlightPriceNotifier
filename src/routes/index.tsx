import { createFileRoute, Link } from "@tanstack/react-router";
import { BellRing, Radar, CalendarX2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flight Price Notifier — 機票降價通知" },
      { name: "description", content: "設定航線與目標價，機票降價就通知你。Set a route and a target price — we email you when the fare drops." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Radar, title: "盯緊熱門航線", en: "Always-on route watching", body: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。" },
  { icon: BellRing, title: "達標自動通知", en: "Target-price email alerts", body: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。" },
  { icon: CalendarX2, title: "隨時取消", en: "Cancel anytime", body: "月訂閱制，不想用隨時停，沒有綁約。" },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background font-sans">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <Logo />
        <Button asChild className="shrink-0">
          <Link to="/auth">Sign in / 登入</Link>
        </Button>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-4xl px-5 pb-24 pt-20 text-center sm:pt-28">
          <Reveal>
            <p className="mx-auto mb-6 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary-glow">
              台北出發 · 東京 · 首爾
            </p>
            <h1 className="text-gradient text-5xl font-extrabold tracking-tight sm:text-7xl">Flight Price Notifier</h1>
            <p className="mt-6 text-xl font-semibold text-foreground sm:text-2xl">設定航線與目標價，機票降價就通知你</p>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">Set a route and a target price — we email you when the fare drops.</p>
            <div className="mt-10">
              <Button asChild size="lg">
                <Link to="/auth" search={{ mode: "signup" }}>開始追蹤票價 · Get started</Link>
              </Button>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-28 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <article className="h-full rounded-2xl border border-border bg-card/70 p-6 transition-colors hover:border-primary/40">
                <span className="mb-5 grid size-11 place-items-center rounded-xl bg-primary/15 text-primary-glow">
                  <f.icon className="size-5" />
                </span>
                <h2 className="text-lg font-semibold text-card-foreground">
                  {f.title} <span className="block text-sm font-medium text-muted-foreground">{f.en}</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </section>
      </main>

      <footer className="relative z-10 border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Flight Price Notifier</footer>
    </div>
  );
}
