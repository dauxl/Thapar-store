import { describe, expect, it } from "vitest";
import { formatINR, getProduct, PRODUCTS } from "@/lib/products";

describe("products", () => {
  it("formats rupees with Indian digit grouping", () => {
    expect(formatINR(1499)).toBe("₹1,499");
    expect(formatINR(123456)).toBe("₹1,23,456");
  });

  it("finds products by slug and has unique slugs", () => {
    expect(getProduct("crest-mug")?.name).toBe("Crest Mug");
    expect(getProduct("nope")).toBeUndefined();
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
  });
});
