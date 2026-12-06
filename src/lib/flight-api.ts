export type PlanName = "tokyo" | "seoul";

export type Subscription = {
  email: string;
  route: string;
  plan_name: PlanName;
  target_price: number;
  currency: "TWD";
  updated_at?: string;
};

function apiUrl(): string {
  const url = import.meta.env.VITE_FLIGHT_API_URL;
  if (!url) throw new Error("Missing VITE_FLIGHT_API_URL");
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export async function listSubscriptions(email: string): Promise<Subscription[]> {
  const res = await fetch(`${apiUrl()}/subscriptions?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error(`Failed to load subscriptions (${res.status})`);
  const data = (await res.json()) as { subscriptions?: Subscription[] };
  return data.subscriptions ?? [];
}

export async function saveSubscription(input: {
  email: string;
  plan_name: PlanName;
  target_price: number;
}): Promise<Subscription> {
  const res = await fetch(`${apiUrl()}/subscribe`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = (await res.json().catch(() => ({}))) as Partial<Subscription> & { error?: string };
  if (!res.ok) throw new Error(data.error ?? `Failed to subscribe (${res.status})`);
  return data as Subscription;
}
