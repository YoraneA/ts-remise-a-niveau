import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AppModule } from "./app.module";

describe("Jour 4 : POST /products", () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app?.close();
  });

  it("corps valide : 201 avec le nom nettoyé", async () => {
    const res = await request(app.getHttpServer()).post("/products").send({ name: "  Stylo bleu  ", price: 3 }).expect(201);
    expect(res.body).toMatchObject({ name: "Stylo bleu", price: 3 });

    const list = await request(app.getHttpServer()).get("/products").expect(200);
    expect(list.body).toHaveLength(3);
  });

  it("prix négatif : 400 et l'erreur mentionne `price`", async () => {
    const res = await request(app.getHttpServer()).post("/products").send({ name: "Stylo", price: -5 }).expect(400);
    expect(JSON.stringify(res.body)).toContain("price");
  });

  it("prix égal à 0 : 400 et l'erreur mentionne `price` (borne exclue)", async () => {
    const res = await request(app.getHttpServer()).post("/products").send({ name: "Stylo", price: 0 }).expect(400);
    expect(JSON.stringify(res.body)).toContain("price");
  });

  it("prix décimal : 201 et le prix est conservé", async () => {
    const res = await request(app.getHttpServer()).post("/products").send({ name: "Stylo", price: 2.5 }).expect(201);
    expect(res.body).toMatchObject({ name: "Stylo", price: 2.5 });
  });

  it("prix décimal strictement positif mais inférieur à 1 : 201", async () => {
    await request(app.getHttpServer()).post("/products").send({ name: "Gomme", price: 0.5 }).expect(201);
  });

  it("sans name : 400 et l'erreur mentionne `name`", async () => {
    const res = await request(app.getHttpServer()).post("/products").send({ price: 2 }).expect(400);
    expect(JSON.stringify(res.body)).toContain("name");
  });

  it("nom d'un seul caractère après trim : 400", async () => {
    await request(app.getHttpServer()).post("/products").send({ name: "  a  ", price: 2 }).expect(400);
  });
});
