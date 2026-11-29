// Fourni : vérifie la validation et la forme de la réponse. La signature d'une URL est calculée localement :
// ce test n'a pas besoin que MinIO tourne (l'envoi réel et l'expiration se vérifient avec curl, voir jour3/README.md).
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { UploadsModule } from "./uploads.module";

describe("Jour 3 : POST /uploads (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [UploadsModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  it.each(["image/png", "image/jpeg"])("%s : 201 avec une URL pré-signée en PUT", async (contentType) => {
    const res = await request(app.getHttpServer()).post("/uploads").send({ contentType }).expect(201);
    expect(typeof res.body.key).toBe("string");
    const url = new URL(res.body.url);
    expect(url.host).toBe("localhost:9000");
    expect(url.pathname).toBe(`/uploads/${res.body.key}`); // forcePathStyle : /<bucket>/<clé>
    expect(url.searchParams.get("X-Amz-Signature")).toBeTruthy();
  });

  it("text/html est refusé (400)", async () => {
    await request(app.getHttpServer()).post("/uploads").send({ contentType: "text/html" }).expect(400);
  });

  it("deux envois donnent deux clés différentes", async () => {
    const a = await request(app.getHttpServer()).post("/uploads").send({ contentType: "image/png" });
    const b = await request(app.getHttpServer()).post("/uploads").send({ contentType: "image/png" });
    expect(a.body.key).not.toBe(b.body.key);
  });
});
