import { expectTypeOf, test } from "vitest";
import { finalPrice, type DiscountedProduct, type Product } from "./jour1.js";

test("Product a les bons champs", () => {
  expectTypeOf<Product>().toHaveProperty("id");
  expectTypeOf<Product>().toHaveProperty("name");
  expectTypeOf<Product["price"]>().toEqualTypeOf<number>();
  expectTypeOf<Product["description"]>().toEqualTypeOf<string | undefined>();
  expectTypeOf<DiscountedProduct["discountPercent"]>().toEqualTypeOf<number>();
});

test("finalPrice refuse un produit sans discountPercent", () => {
  const product: Product = { id: 1, name: "Stylo", price: 2 };
  // @ts-expect-error : il manque discountPercent
  finalPrice(product);
});
