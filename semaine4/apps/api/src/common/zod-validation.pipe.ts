import { PipeTransform } from "@nestjs/common";
import { ZodType } from "zod";

// TODO : reprends ton ZodValidationPipe de la semaine 2 (jour 4).
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodType) {}

  transform(value: unknown) {
    // TODO
    return value;
  }
}
