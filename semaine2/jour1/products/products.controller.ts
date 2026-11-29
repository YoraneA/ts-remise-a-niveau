import {Controller, Get, Param, ParseIntPipe} from "@nestjs/common";
import {Product, ProductsService} from "./products.service";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // TODO : GET /products
  @Get()
  getProducts(): Product[] {
    return this.productsService.findAll();
  }

  // TODO : GET /products/:id avec ParseIntPipe
  @Get(':id')
  getProductById(@Param('id', ParseIntPipe) id: number): Product {
    return this.productsService.findOne(id);
  }
}
