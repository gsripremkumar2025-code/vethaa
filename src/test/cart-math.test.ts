import { describe, expect, it } from "vitest";
import { totals, validQuantity } from "../data/cart-math.jsx";
describe("shopping calculations", () => {
  it("calculates savings from already discounted prices without deducting twice", () => {
    expect(totals(240, 280)).toEqual({ subtotal: 240, delivery: 40, discount: 40, total: 280 });
  });
  it("provides free delivery at the displayed 500 rupee threshold", () => {
    expect(totals(499, 499).delivery).toBe(40);
    expect(totals(500, 500).delivery).toBe(0);
  });
  it("does not charge delivery for an empty cart", () => {
    expect(totals(0, 0).total).toBe(0);
  });
  it("keeps quantities positive whole numbers", () => {
    expect(validQuantity(0)).toBe(1);
    expect(validQuantity(2.9)).toBe(2);
    expect(validQuantity(100)).toBe(99);
  });
});
