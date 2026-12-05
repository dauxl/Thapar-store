import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const appDir = path.resolve(__dirname, "../app");

// One page file per URL the store exposes.
describe("App routing", () => {
  it.each([
    ["/", "page.tsx"],
    ["/shop", "shop/page.tsx"],
    ["/cart", "cart/page.tsx"],
    ["/checkout", "checkout/page.tsx"],
    ["/track-order", "track-order/page.tsx"],
    ["/product/:slug", "product/[slug]/page.tsx"],
  ])("has a page for %s", (_url, file) => {
    expect(existsSync(path.join(appDir, file))).toBe(true);
  });
});
