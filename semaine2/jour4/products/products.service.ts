import { Injectable } from "@nestjs/common";
import { CreateProductDto } from "./create-product.schema";

export type Product = { name: string; price: number };

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { name: "Stylo", price: 2 },
    { name: "Cahier", price: 5 },
  ];

  findAll(): Product[] {
    return this.products;
  }

  create(dto: CreateProductDto): Product {
    // TODO : ajouter le produit (sans muter le tableau existant) et le renvoyer
    const newProduct = { ...dto };

    this.products = [
      ...this.products,
      newProduct,
    ];

    return newProduct;
  }
}
