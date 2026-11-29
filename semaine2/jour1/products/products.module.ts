import { Module } from "@nestjs/common";
import {ProductsService} from "./products.service";
import {ProductsController} from "./products.controller";

// TODO : déclarer le controller, le provider, et exporter ProductsService
@Module({
  controllers: [ProductsController],
  exports: [ProductsService],
  providers: [ProductsService]
})
export class ProductsModule {}

// Pourquoi l'injection échoue sans `exports` (2 phrases) :
// TODO
