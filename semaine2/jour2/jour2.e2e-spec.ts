import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AppModule } from "./app.module";
import { resetTrace, trace } from "./trace";

describe("Jour 2", () => {
  let app: INestApplication;

  beforeAll(async () => {
    jest.spyOn(console, "log").mockImplementation(() => undefined);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
    jest.restoreAllMocks();
  });

  beforeEach(() => resetTrace());

  it("GET /demo?q=test traverse les maillons dans l'ordre", async () => {
    await request(app.getHttpServer()).get("/demo?q=test").expect(200);
    expect(trace).toEqual(["middleware", "guard", "interceptor:avant", "pipe", "controller", "interceptor:après"]);
  });

  it("GET /demo/boom renvoie la réponse du filtre", async () => {
    const res = await request(app.getHttpServer()).get("/demo/boom").expect(400);
    expect(res.body).toEqual({ error: "oups", path: "/demo/boom" });
  });
});
