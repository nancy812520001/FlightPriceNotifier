import { matchRoutes } from "react-router";
import { describe, expect, it } from "vitest";

import { routes } from "@/router";

// Match routes without rendering: pages need Supabase and network the test run lacks.
describe("App routing", () => {
  const leafPath = (url: string) => matchRoutes(routes, url)?.at(-1)?.route;

  it.each(["/", "/app", "/sign-in", "/sign-up"])(
    "matches a page for %s instead of not found",
    (url) => {
      const leaf = leafPath(url);
      expect(leaf).toBeDefined();
      expect(leaf?.path).not.toBe("*");
    },
  );

  it("falls back to not found for unknown URLs", () => {
    expect(leafPath("/does-not-exist")?.path).toBe("*");
  });
});
