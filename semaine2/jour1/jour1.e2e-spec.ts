import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AppModule } from "./app.module";
import { OrdersService } from "./orders/orders.service";

describe("Jour 1", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  it("GET /products répond 200 avec les 3 produits", async () => {
    const res = await request(app.getHttpServer()).get("/products").expect(200);
    expect(res.body).toHaveLength(3);
  });

  it("GET /products/1 répond 200", async () => {
    const res = await request(app.getHttpServer()).get("/products/1").expect(200);
    expect(res.body).toEqual({ id: 1, name: "Stylo", price: 2 });
  });

  it("GET /products/99 répond 404", async () => {
    await request(app.getHttpServer()).get("/products/99").expect(404);
  });

  it("GET /products/abc répond 400 (ParseIntPipe)", async () => {
    await request(app.getHttpServer()).get("/products/abc").expect(400);
  });

  it("OrdersService utilise ProductsService", () => {
    expect(app.get(OrdersService).total(2, 3)).toBe(15);
  });
});
