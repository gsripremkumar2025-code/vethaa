import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { categories, dairyCollectionImage, products } from "../data/products.js";

describe("product imagery", () => {
  it("uses bundled JPEGs for every category, product, and hero image", () => {
    const images = new Set([
      dairyCollectionImage,
      ...categories.map((category) => category.image),
      ...products.map((product) => product.image),
    ]);

    for (const image of images) {
      expect(image).toMatch(/^\/images\/[\w-]+\.jpg$/);
      const file = resolve(process.cwd(), "public", image.slice(1));
      expect(existsSync(file), `missing bundled image ${image}`).toBe(true);
      expect(
        readFileSync(file)
          .subarray(0, 3)
          .equals(Buffer.from([0xff, 0xd8, 0xff])),
      ).toBe(true);
    }
  });
});
