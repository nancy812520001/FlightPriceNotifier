import { useEffect, useState, type FormEvent } from "react";
import { BadgeCheck, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  listSubscriptions,
  saveSubscription,
  type PlanName,
  type Subscription,
} from "@/lib/flight-api";

const PLANS: { name: PlanName; title: string; en: string; hint: number }[] = [
  { name: "tokyo", title: "台北 ✈ 東京", en: "Taipei → Tokyo", hint: 9325 },
  { name: "seoul", title: "台北 ✈ 首爾", en: "Taipei → Seoul", hint: 5989 },
];

const ntd = (n: number) => `NT$${n.toLocaleString("en-US")}`;

export function SubscribePlans({ email }: { email: string }) {
  const [subs, setSubs] = useState<Partial<Record<PlanName, Subscription>>>({});
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    listSubscriptions(email)
      .then((rows) => {
        if (!active) return;
        const map: Partial<Record<PlanName, Subscription>> = {};
        for (const r of rows) map[r.plan_name] = r;
        setSubs(map);
      })
      .catch((e: unknown) => {
        if (active) setLoadError(e instanceof Error ? e.message : String(e));
      });
    return () => {
      active = false;
    };
  }, [email]);

  return (
    <section className="mt-10">
      <h2 className="text-3xl font-semibold text-foreground">訂閱航線 · Watch a route</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        設定目標價（新台幣），每 30 分鐘幫你查一次最低票價，達標就寄 email 通知你。
      </p>
      {loadError && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          無法載入訂閱狀態：{loadError}
        </p>
      )}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {PLANS.map((plan) => (
          <PlanCard
            key={plan.name}
            plan={plan}
            email={email}
            current={subs[plan.name]}
            onSaved={(s) => setSubs((prev) => ({ ...prev, [plan.name]: s }))}
          />
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        票價參考：東京約 {ntd(9325)}、首爾約 {ntd(5989)}（實際以每次查價為準）。
      </p>
    </section>
  );
}

function PlanCard({
  plan,
  email,
  current,
  onSaved,
}: {
  plan: (typeof PLANS)[number];
  email: string;
  current: Subscription | undefined;
  onSaved: (s: Subscription) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputId = `target-${plan.name}`;

  useEffect(() => {
    if (current) setValue(String(current.target_price));
  }, [current]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const target = Number(value);
    if (!Number.isFinite(target) || target <= 0) {
      setError("請輸入大於 0 的目標價");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const saved = await saveSubscription({
        email,
        plan_name: plan.name,
        target_price: Math.round(target),
      });
      onSaved({ ...saved, email, plan_name: plan.name });
      setEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="glass rounded-3xl border border-white/70 p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-blush/70 to-sky/80 text-primary-glow ring-1 ring-white/80">
            <Plane className="size-5" />
          </span>
          <div>
            <h3 className="font-display text-2xl font-semibold text-card-foreground">
              {plan.title}
            </h3>
            <p className="text-xs tracking-wide text-muted-foreground">{plan.en}</p>
          </div>
        </div>
        {current && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sage/15 px-3 py-1 text-xs font-medium text-primary-glow">
            <BadgeCheck className="size-3.5" /> 已訂閱
          </span>
        )}
      </div>

      {current && !editing ? (
        <div className="mt-5">
          <p className="text-sm text-muted-foreground">目前目標價</p>
          <p className="font-display text-3xl font-semibold text-primary">
            {ntd(current.target_price)}
          </p>
          <Button variant="outline" className="mt-4 w-full" onClick={() => setEditing(true)}>
            更新目標價 · Update
          </Button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <div className="space-y-2">
            <Label htmlFor={inputId}>目標價（TWD）</Label>
            <Input
              id={inputId}
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              required
              placeholder={`例如 ${plan.hint}`}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "儲存中…" : current ? "儲存新目標價" : "開始追蹤"}
          </Button>
          {current && (
            <button
              type="button"
              className="w-full text-center text-xs text-muted-foreground hover:text-foreground"
              onClick={() => {
                setEditing(false);
                setValue(String(current.target_price));
                setError(null);
              }}
            >
              取消
            </button>
          )}
        </form>
      )}
    </article>
  );
}
