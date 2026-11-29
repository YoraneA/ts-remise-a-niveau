import { PipeTransform } from "@nestjs/common";
import { ZodType } from "zod";

// TODO : pipe générique. safeParse avec le schéma reçu ;
// en cas d'échec, lever BadRequestException avec la liste des erreurs (champ + message) ;
// en cas de succès, renvoyer les données PARSÉES (donc nettoyées).
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodType) {}

  transform(value: unknown) {
    // TODO
    return value;
  }
}
