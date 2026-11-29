import { Controller, Get } from "@nestjs/common";

@Controller("demo")
export class DemoController {
  // TODO : GET /demo?q=... avec le guard, l'interceptor, et le pipe sur le paramètre q
  //        le handler appelle step("controller")
  @Get()
  demo() {
    return { ok: true };
  }

  // TODO : GET /demo/boom qui lève new BadRequestException("oups")
}
