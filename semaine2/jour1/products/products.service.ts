import {Injectable, NotFoundException} from "@nestjs/common";

export type Product = { id: number; name: string; price: number };

@Injectable()
export class ProductsService {
  // Données de départ
  private readonly products: Product[] = [
    { id: 1, name: "Stylo", price: 2 },
    { id: 2, name: "Cahier", price: 5 },
    { id: 3, name: "Règle", price: 1 },
  ];

  findAll(): Product[] {
    // TODO
    return this.products;
  }

  findOne(id: number): Product {
    // TODO : lever NotFoundException si l'id est inconnu
    const productFound = this.products.find(product => product.id === id);
    if (productFound) {
      return productFound;
    }

    throw new NotFoundException("ID inconnu");
  }
}
