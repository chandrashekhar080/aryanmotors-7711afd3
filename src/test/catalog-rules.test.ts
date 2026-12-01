import { describe, expect, it } from "vitest";
import { bookingAmount, catalog } from "@/lib/catalog";

describe("tractor booking rules", () => {
  it("asks for 10% of the listed tractor price", () => {
    expect(bookingAmount(800000)).toBe(80000);
  });

  it("shows exactly 12 tractors on the home preview from the catalog", () => {
    expect(catalog.tractor.slice(0, 12)).toHaveLength(12);
  });

  it("gives every tractor ten detail-page photos", () => {
    expect(catalog.tractor.every((t) => t.images.length === 10)).toBe(true);
  });
});
