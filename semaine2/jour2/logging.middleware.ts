// TODO : NestMiddleware : step("middleware") puis next()
import {NestMiddleware} from "@nestjs/common";
import {NextFunction} from "express";
import {step} from "./trace";

export class LogMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    step("middleware");
    next();
  }
}
