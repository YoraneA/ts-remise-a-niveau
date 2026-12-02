import {Body, Controller, Get, Post} from "@nestjs/common";
import {ProductsService} from "./products.service";
import {CreateProductDto, CreateProductSchema} from "./create-product.schema";
import {ZodValidationPipe} from "../zod-validation.pipe";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // TODO : POST /products, corps validé par new ZodValidationPipe(CreateProductSchema)
  @Post()
  create(@Body(new ZodValidationPipe(CreateProductSchema)) body: CreateProductDto) {
    return this.productsService.create(body);
  }
}
