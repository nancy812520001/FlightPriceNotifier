import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.stubEnv("VITE_FLIGHT_API_URL", "https://api.example.test");

import { SubscribePlans } from "@/components/SubscribePlans";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("SubscribePlans", () => {
  afterEach(() => vi.restoreAllMocks());

  it("shows the subscribed state for existing rows", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      jsonResponse({
        subscriptions: [
          {
            email: "a@b.co",
            route: "TPE-TYO",
            plan_name: "tokyo",
            target_price: 12000,
            currency: "TWD",
          },
        ],
      }),
    );
    render(<SubscribePlans email="a@b.co" />);
    expect(await screen.findByText("已訂閱")).toBeInTheDocument();
    expect(screen.getByText("NT$12,000")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /更新目標價/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "開始追蹤" })).toBeInTheDocument();
  });

  it("posts a new subscription and flips the card", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(jsonResponse({ subscriptions: [] }))
      .mockResolvedValueOnce(
        jsonResponse({
          ok: true,
          route: "TPE-SEL",
          plan_name: "seoul",
          target_price: 7000,
          currency: "TWD",
        }),
      );
    render(<SubscribePlans email="a@b.co" />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    fireEvent.change(screen.getByLabelText("目標價（TWD）", { selector: "#target-seoul" }), {
      target: { value: "7000" },
    });
    fireEvent.click(screen.getAllByRole("button", { name: "開始追蹤" })[1]!);
    expect(await screen.findByText("NT$7,000")).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[1]!;
    expect(url).toBe("https://api.example.test/subscribe");
    expect(JSON.parse(String((init as RequestInit).body))).toEqual({
      email: "a@b.co",
      plan_name: "seoul",
      target_price: 7000,
    });
  });
});
