import { describe, expect, it } from "vitest";
import products from "../../data/pending-products.json";

describe("Requested product import", () => {
  it("prices DualSense at COP 280000", () => {
    expect(products.find((p) => p.name === "Control inalámbrico PS5 DualSense")?.price).toBe(280000);
  });
  it("prices Auskang WT-1033 at COP 220000", () => {
    expect(products.find((p) => p.name === "Power bank magnético Auskang WT-1033")?.price).toBe(220000);
  });
  it("prices Redragon Shiva K512 at COP 170000", () => {
    expect(products.find((p) => p.name === "Teclado Redragon Shiva K512")?.price).toBe(170000);
  });
  it("prepares three units of each of the three products", () => {
    expect(products).toHaveLength(3);
    expect(products.map((p) => p.stock)).toEqual([3, 3, 3]);
  });
});