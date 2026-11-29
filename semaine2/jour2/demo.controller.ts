import {BadRequestException, Controller, Get, Query, UseFilters, UseGuards, UseInterceptors} from "@nestjs/common";
import {LogGuard} from "./demo.guard";
import {LogInterceptor} from "./timing.interceptor";
import {LogPipe} from "./demo.pipe";
import {step} from "./trace";
import {HttpExceptionFilter} from "./http-exception.filter";

@Controller("demo")
export class DemoController {
  // TODO : GET /demo?q=... avec le guard, l'interceptor, et le pipe sur le paramètre q
  //        le handler appelle step("controller")
  @UseGuards(LogGuard)
  @UseInterceptors(LogInterceptor)
  @Get()
  demo(@Query("q", LogPipe) q: string) {
    step("controller");

    return { ok: true };
  }

  // TODO : GET /demo/boom qui lève new BadRequestException("oups")
  @Get("/boom")
  @UseFilters(new HttpExceptionFilter())
  boom() {
    throw new BadRequestException("oups");
  }
}
