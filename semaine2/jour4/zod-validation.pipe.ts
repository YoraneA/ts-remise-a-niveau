import {BadRequestException, PipeTransform} from "@nestjs/common";
import {z, ZodType} from "zod";

// TODO : pipe générique. safeParse avec le schéma reçu ;
// en cas d'échec, lever BadRequestException avec la liste des erreurs (champ + message) ;
// en cas de succès, renvoyer les données PARSÉES (donc nettoyées).
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodType) {
  }

  transform(value: unknown) {
    // TODO
    const result = z.safeParse(this.schema, value);

    if (!result.success) {
      throw new BadRequestException({
          "message": "Validation failed",
          "errors": result.error.issues
            .map(issue => {
              return { path: issue.path.join(" > "), "message": issue.message }
            })
        }
      )
    }

    return result.data;
  }
}
