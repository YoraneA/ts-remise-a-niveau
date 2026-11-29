import { Controller } from "@nestjs/common";

// TODO :
// - POST /uploads : corps validé par ZodValidationPipe(CreateUploadSchema), renvoie { url, key }
// - GET /uploads/:key : renvoie { url } (URL de téléchargement pré-signée)
@Controller("uploads")
export class UploadsController {}
