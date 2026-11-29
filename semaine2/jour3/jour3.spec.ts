import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CreateUserSchema, PasswordForm, Payment } from "./schemas";

const valid = { email: "  ADA@Mail.com ", age: 30, role: "admin" };

describe("Jour 3 : CreateUserSchema", () => {
  it("normalise l'email", () => {
    const user = CreateUserSchema.parse(valid) as { email: string };
    expect(user.email).toBe("ada@mail.com");
  });

  it.each([
    ["email invalide", { ...valid, email: "pas-un-email" }, "email"],
    ["mineur", { ...valid, age: 17 }, "age"],
    ["âge non entier", { ...valid, age: 18.5 }, "age"],
    ["rôle inconnu", { ...valid, role: "root" }, "role"],
  ])("refuse : %s, avec un message sur le bon champ", (_label, input, field) => {
    const result = CreateUserSchema.safeParse(input);
    expect(result.success).toBe(false);
    const issue = result.error?.issues.find((i) => i.path[0] === field);
    expect(issue).toBeDefined();
    expect(issue?.message.length).toBeGreaterThan(0);
  });

  it("accepte 18 ans pile", () => {
    expect(CreateUserSchema.safeParse({ ...valid, age: 18 }).success).toBe(true);
  });
});

describe("Jour 3 : PasswordForm", () => {
  it("accepte deux mots de passe identiques", () => {
    expect(PasswordForm.safeParse({ password: "motdepasse", confirm: "motdepasse" }).success).toBe(true);
  });

  it("refuse un mot de passe trop court", () => {
    expect(PasswordForm.safeParse({ password: "court", confirm: "court" }).success).toBe(false);
  });

  it("place l'erreur de confirmation sur `confirm`", () => {
    const result = PasswordForm.safeParse({ password: "motdepasse", confirm: "autrechose" });
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((i) => i.path.join(".") === "confirm")).toBe(true);
  });
});

describe("Jour 3 : Payment", () => {
  it("convertit paidAt en Date", () => {
    const payment = Payment.parse({ status: "paid", paidAt: "2025-01-31" }) as { paidAt: Date };
    expect(payment.paidAt).toBeInstanceOf(Date);
    expect(payment.paidAt.toISOString().startsWith("2025-01-31")).toBe(true);
  });

  it("accepte pending et failed avec raison", () => {
    expect(Payment.safeParse({ status: "pending" }).success).toBe(true);
    expect(Payment.safeParse({ status: "failed", reason: "carte refusée" }).success).toBe(true);
  });

  it("refuse failed sans raison et un statut inconnu", () => {
    expect(Payment.safeParse({ status: "failed" }).success).toBe(false);
    expect(Payment.safeParse({ status: "refunded" }).success).toBe(false);
  });
});

describe("Jour 3 : aucun type écrit à la main", () => {
  it("schemas.ts ne contient pas d'interface", () => {
    const code = readFileSync(join(__dirname, "schemas.ts"), "utf8");
    expect(code).not.toMatch(/\binterface\s+\w+/);
  });
});
