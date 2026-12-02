import { BadRequestException } from "@nestjs/common";
import { z } from "zod";
import { ZodValidationPipe } from "./zod-validation.pipe";

const getBadRequestBody = (action: () => unknown) => {
  try {
    action();
  } catch (error) {
    if (error instanceof BadRequestException) {
      return error.getResponse() as { message: string; errors: { path: unknown; message: string }[] };
    }
    throw error;
  }
  throw new Error("BadRequestException attendue, mais aucune erreur levée");
};

describe("ZodValidationPipe", () => {
  describe("générique : utilise le schéma reçu dans le constructeur", () => {
    const AgeSchema = z.object({ age: z.number().int().min(18) });

    it("accepte une valeur valide pour un schéma autre que celui des produits", () => {
      const pipe = new ZodValidationPipe(AgeSchema);

      expect(pipe.transform({ age: 30 })).toEqual({ age: 30 });
    });

    it("rejette une valeur invalide pour ce schéma", () => {
      const pipe = new ZodValidationPipe(AgeSchema);

      expect(() => pipe.transform({ age: 10 })).toThrow(BadRequestException);
    });

    it("ne valide pas avec un autre schéma que celui reçu", () => {
      const pipe = new ZodValidationPipe(AgeSchema);

      // Valide pour un schéma de produit, mais pas pour AgeSchema
      expect(() => pipe.transform({ name: "Stylo", price: 2 })).toThrow(BadRequestException);
    });
  });

  describe("succès", () => {
    it("renvoie les données PARSÉES (nettoyées), pas la valeur brute", () => {
      const pipe = new ZodValidationPipe(z.object({ name: z.string().trim() }));

      expect(pipe.transform({ name: "  Stylo  " })).toEqual({ name: "Stylo" });
    });
  });

  describe("échec", () => {
    const schema = z.object({ name: z.string().min(2), price: z.number().gt(0) });

    it("lève une BadRequestException (400)", () => {
      const pipe = new ZodValidationPipe(schema);

      expect(() => pipe.transform({ name: "Stylo", price: -5 })).toThrow(BadRequestException);
    });

    it("a le format { message: 'Validation failed', errors: [...] }", () => {
      const pipe = new ZodValidationPipe(schema);

      const body = getBadRequestBody(() => pipe.transform({ name: "Stylo", price: -5 }));

      expect(body.message).toBe("Validation failed");
      expect(body.errors).toHaveLength(1);
      expect(body.errors[0]).toEqual({ path: expect.anything(), message: expect.any(String) });
    });

    it("indique le champ concerné sous forme de chaîne dans `path`", () => {
      const pipe = new ZodValidationPipe(schema);

      const body = getBadRequestBody(() => pipe.transform({ name: "Stylo", price: -5 }));

      expect(body.errors[0]?.path).toBe("price");
    });

    it("joint les chemins imbriqués avec ' > '", () => {
      const nestedSchema = z.object({ address: z.object({ city: z.string().min(2) }) });
      const pipe = new ZodValidationPipe(nestedSchema);

      const body = getBadRequestBody(() => pipe.transform({ address: { city: "a" } }));

      expect(body.errors[0]?.path).toBe("address > city");
    });

    it("liste une erreur par champ invalide", () => {
      const pipe = new ZodValidationPipe(schema);

      const body = getBadRequestBody(() => pipe.transform({ name: "a", price: -5 }));

      expect(body.errors).toHaveLength(2);
    });

    it("n'écrit rien dans la console", () => {
      const logSpy = jest.spyOn(console, "log").mockImplementation(() => undefined);
      const pipe = new ZodValidationPipe(schema);

      expect(() => pipe.transform({ price: -5 })).toThrow();

      expect(logSpy).not.toHaveBeenCalled();
      logSpy.mockRestore();
    });
  });
});
