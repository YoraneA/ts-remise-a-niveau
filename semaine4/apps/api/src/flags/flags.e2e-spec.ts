// Fourni : vérifie le critère de réussite du jour 2 côté API (ne remplace pas le test unitaire du guard à écrire).
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { FlagsModule } from "./flags.module";

// Même formule qu'au jour 1, pour choisir un utilisateur dans le rollout et un en dehors.
const bucket = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0) % 100;
const ids = Array.from({ length: 200 }, (_, i) => `user-${i}`);
const inRollout = ids.find((id) => bucket(id) < 50)!;
const outOfRollout = ids.find((id) => bucket(id) >= 50)!;

describe("Jour 2 : flags (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [FlagsModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  it("GET /flags renvoie l'état des flags", async () => {
    const res = await request(app.getHttpServer()).get("/flags").set("x-user-id", inRollout).expect(200);
    expect(res.body).toMatchObject({ nouvelle_timeline: true, export_pdf: false, tasks_v2: false });
  });

  it("flag allumé pour l'utilisateur : GET /timeline répond 200", async () => {
    await request(app.getHttpServer()).get("/timeline").set("x-user-id", inRollout).expect(200);
  });

  it("flag éteint pour l'utilisateur : GET /timeline répond 404", async () => {
    await request(app.getHttpServer()).get("/timeline").set("x-user-id", outOfRollout).expect(404);
  });
});
