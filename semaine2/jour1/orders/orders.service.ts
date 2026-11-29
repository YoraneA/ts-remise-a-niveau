import {Injectable, NotFoundException} from "@nestjs/common";
import {Product, ProductsService} from "../products/products.service";

@Injectable()
export class OrdersService {
  // TODO : injecter ProductsService dans le constructeur
  constructor(private readonly productsService: ProductsService) {}

  total(productId: number, qty: number): number {
    // TODO : prix du produit × qty
    const productFound: Product = this.productsService.findOne(productId);

    return productFound.price * qty;
  }
}
