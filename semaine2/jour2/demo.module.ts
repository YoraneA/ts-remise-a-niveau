import {MiddlewareConsumer, Module, NestModule} from "@nestjs/common";
import { DemoController } from "./demo.controller";
import {LogMiddleware} from "./logging.middleware";

// TODO : brancher le middleware (implements NestModule + configure()), et éventuellement APP_FILTER
@Module({
  controllers: [DemoController],
})
export class DemoModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LogMiddleware).forRoutes("demo");
  }
}