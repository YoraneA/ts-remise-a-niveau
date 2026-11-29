import { S3Client } from "@aws-sdk/client-s3";
import { s3Config } from "./s3.config";

// TODO : new S3Client({ endpoint, region, credentials, forcePathStyle: true }) à partir de s3Config
export function createS3Client(): S3Client {
  void s3Config;
  throw new Error("TODO");
}
