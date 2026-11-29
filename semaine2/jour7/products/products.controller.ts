import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { CreateProductDto, CreateProductSchema } from "../../jour4/products/create-product.schema";
import { ZodValidationPipe } from "../../jour4/zod-validation.pipe";
import { ProductsService } from "./products.service";

// Fourni.
@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateProductSchema)) dto: CreateProductDto) {
    return this.productsService.create(dto);
  }
}
