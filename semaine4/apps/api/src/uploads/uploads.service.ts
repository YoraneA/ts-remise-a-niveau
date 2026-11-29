import { Injectable } from "@nestjs/common";

@Injectable()
export class UploadsService {
  // TODO : un S3Client (createS3Client) ; une clé unique (ex. `${randomUUID()}.png`) ;
  // URL pré-signée en PUT avec getSignedUrl(client, new PutObjectCommand({ Bucket, Key, ContentType }), { expiresIn })
  async createUploadUrl(contentType: string, expiresIn = 300): Promise<{ url: string; key: string }> {
    void contentType;
    void expiresIn;
    throw new Error("TODO");
  }

  // TODO : URL pré-signée en GET (GetObjectCommand) pour relire le fichier
  async createDownloadUrl(key: string, expiresIn = 300): Promise<{ url: string }> {
    void key;
    void expiresIn;
    throw new Error("TODO");
  }
}
