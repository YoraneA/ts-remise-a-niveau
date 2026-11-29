import { Module } from "@nestjs/common";
import { DemoController } from "./demo.controller";

// TODO : brancher le middleware (implements NestModule + configure()), et éventuellement APP_FILTER
@Module({
  controllers: [DemoController],
})
export class DemoModule {}
