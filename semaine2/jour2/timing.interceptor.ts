// TODO : NestInterceptor : step("interceptor:avant"), puis next.handle().pipe(tap(() => step("interceptor:après")))
import {CallHandler, ExecutionContext, NestInterceptor} from "@nestjs/common";
import {tap} from "rxjs";
import {step} from "./trace";

export class LogInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<any>) {
    this.beforeExecution();

    return next
      .handle()
      .pipe(
        tap(() => this.afterExecution())
      );
  }

  beforeExecution() {
    step("interceptor:avant")
  }

  afterExecution() {
    step("interceptor:après")
  }
}
