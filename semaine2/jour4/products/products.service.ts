import { Injectable } from "@nestjs/common";
import { CreateProductDto } from "./create-product.schema";

export type Product = { id: number; name: string; price: number };

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: "Stylo", price: 2 },
    { id: 2, name: "Cahier", price: 5 },
  ];

  findAll(): Product[] {
    return this.products;
  }

  create(dto: CreateProductDto): Product {
    // TODO : ajouter le produit (sans muter le tableau existant) et le renvoyer
    throw new Error("TODO");
  }
}
