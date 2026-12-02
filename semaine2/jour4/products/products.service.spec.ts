import { ProductsService } from "./products.service";

describe("ProductsService", () => {
  let service: ProductsService;

  beforeEach(() => {
    service = new ProductsService();
  });

  describe("create", () => {
    it("renvoie le produit créé", () => {
      const created = service.create({ name: "Stylo bleu", price: 3 });

      expect(created).toMatchObject({ name: "Stylo bleu", price: 3 });
    });

    it("ajoute le produit à la liste", () => {
      const before = service.findAll().length;

      service.create({ name: "Stylo bleu", price: 3 });

      expect(service.findAll()).toHaveLength(before + 1);
      expect(service.findAll()).toContainEqual(expect.objectContaining({ name: "Stylo bleu", price: 3 }));
    });

    it("ne mute pas le tableau existant", () => {
      const listBefore = service.findAll();
      const lengthBefore = listBefore.length;

      service.create({ name: "Stylo bleu", price: 3 });

      expect(listBefore).toHaveLength(lengthBefore);
      expect(service.findAll()).not.toBe(listBefore);
    });
  });
});
