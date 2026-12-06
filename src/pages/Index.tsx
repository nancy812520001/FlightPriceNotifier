import { Link } from "react-router";
import { BellRing, Radar, CalendarX2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

const features = [
  { icon: Radar, title: "盯緊熱門航線", en: "Always-on route watching", body: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。" },
  { icon: BellRing, title: "達標自動通知", en: "Target-price email alerts", body: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。" },
  { icon: CalendarX2, title: "隨時取消", en: "Cancel anytime", body: "月訂閱制，不想用隨時停，沒有綁約。" },
];

export function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <title>Flight Price Notifier — 機票降價通知</title>
      <div aria-hidden className="petal -top-24 -left-24 h-80 w-80 bg-blush/70" />
      <div aria-hidden className="petal top-40 -right-32 h-96 w-96 bg-sky/80" />
      <div aria-hidden className="petal bottom-0 left-1/4 h-72 w-[28rem] bg-sage/25" />
      <div aria-hidden className="petal -bottom-20 right-10 h-64 w-64 bg-blush/60" />
      <div aria-hidden className="petal top-10 left-1/2 h-56 w-56 -translate-x-1/2 bg-gold/25" />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <Logo />
        <Button asChild className="shrink-0">
          <Link to="/sign-in">Sign in / 登入</Link>
        </Button>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-4xl px-5 pb-24 pt-20 text-center sm:pt-28">
          <Reveal>
            <p className="mx-auto mb-6 inline-flex rounded-full border border-white/70 bg-white/60 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-primary-glow shadow-sm backdrop-blur">
              台北出發 · 東京 · 首爾
            </p>
            <h1 className="text-gradient text-6xl font-semibold italic tracking-tight sm:text-8xl">Flight Price Notifier</h1>
            <p className="mt-6 font-display text-2xl font-semibold text-foreground sm:text-3xl">設定航線與目標價，機票降價就通知你</p>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">Set a route and a target price — we email you when the fare drops.</p>
            <div className="mt-10">
              <Button asChild size="lg">
                <Link to="/sign-up">開始追蹤票價 · Get started</Link>
              </Button>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-28 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <article className="glass h-full rounded-3xl border border-white/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-blush">
                <span className="mb-5 grid size-12 place-items-center rounded-full bg-gradient-to-br from-blush/70 to-sky/80 text-primary-glow ring-1 ring-white/80">
                  <f.icon className="size-5" />
                </span>
                <h2 className="text-xl font-semibold text-card-foreground">
                  {f.title} <span className="mt-0.5 block font-sans text-sm font-medium tracking-wide text-muted-foreground">{f.en}</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/60 bg-white/30 py-8 text-center text-sm tracking-wide text-muted-foreground backdrop-blur">© 2026 Flight Price Notifier</footer>
    </div>
  );
}
