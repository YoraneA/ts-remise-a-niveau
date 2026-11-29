# Jour 3 : S3 et URL pré-signées

## Énoncé
1. Lance un serveur compatible S3 en local et crée un bucket : `pnpm s3:up` démarre MinIO et crée le bucket `uploads` (`docker-compose.yml` ; Docker Desktop doit être lancé). Console web : http://localhost:9001 (`minioadmin` / `minioadmin`).
2. Configure le client AWS SDK v3 avec son `endpoint` et `forcePathStyle: true` (`apps/api/src/uploads/s3.client.ts` ; les valeurs sont dans `s3.config.ts`).
3. Écris `POST /uploads`, qui valide avec Zod que `contentType` vaut `image/png` ou `image/jpeg`, puis renvoie `{ url, key }` (URL pré-signée en PUT). Fichiers : `uploads.schema.ts`, `uploads.service.ts`, `uploads.controller.ts`, et le `ZodValidationPipe` dans `apps/api/src/common/` (reprends celui de la semaine 2).
4. Envoie un fichier :
   ```bash
   curl -X PUT --upload-file photo.png -H "Content-Type: image/png" "<url>"
   ```
   puis lis-le via une URL de téléchargement pré-signée (`GET /uploads/:key`).

Paquets installés : `@aws-sdk/client-s3` et `@aws-sdk/s3-request-presigner` (`getSignedUrl`).

## Critère de réussite
- L'envoi réussit avec l'URL pré-signée.
- `contentType: "text/html"` est refusé par l'API (400).
- Avec `expiresIn: 5`, l'URL est refusée par S3 après 10 secondes.

## Vérification
- `pnpm --filter api test uploads` (fourni) : 201 avec une URL signée en path-style, 400 pour `text/html`. Ce test n'a pas besoin de MinIO.
- L'envoi réel et l'expiration se vérifient avec MinIO lancé, `pnpm dev:api` et `curl`.
