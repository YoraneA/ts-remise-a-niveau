// TODO : PipeTransform : step("pipe") puis renvoyer la valeur
import {ArgumentMetadata, PipeTransform} from "@nestjs/common";
import {step} from "./trace";

export class LogPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    step("pipe");

    return value;
  }
}
