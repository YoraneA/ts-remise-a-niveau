import { Module } from "@nestjs/common";
import { OrdersService } from "./orders.service";
import {ProductsModule} from "../products/products.module";

// TODO : importer ProductsModule
@Module({
  providers: [OrdersService],
  imports: [ProductsModule],
})
export class OrdersModule {}
