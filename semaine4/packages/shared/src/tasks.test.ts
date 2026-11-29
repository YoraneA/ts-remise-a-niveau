import { describe, expect, it } from "vitest";
import { CreateTaskSchema, TaskStatus, UpdateTaskSchema } from "./tasks";

const tomorrow = new Date(Date.now() + 24 * 3600 * 1000).toISOString();
const yesterday = new Date(Date.now() - 24 * 3600 * 1000).toISOString();

describe("jour 5 : schémas des tâches", () => {
  it("TaskStatus accepte todo / doing / done uniquement", () => {
    for (const s of ["todo", "doing", "done"]) expect(TaskStatus.safeParse(s).success).toBe(true);
    expect(TaskStatus.safeParse("archived").success).toBe(false);
  });

  it("CreateTaskSchema nettoie le titre", () => {
    expect(CreateTaskSchema.parse({ title: "  Écrire les tests  " })).toEqual({ title: "Écrire les tests" });
  });

  it('CreateTaskSchema.safeParse({ title: "  " }) échoue', () => {
    expect(CreateTaskSchema.safeParse({ title: "  " }).success).toBe(false);
  });

  it("refuse un titre de plus de 120 caractères", () => {
    expect(CreateTaskSchema.safeParse({ title: "a".repeat(121) }).success).toBe(false);
    expect(CreateTaskSchema.safeParse({ title: "a".repeat(120) }).success).toBe(true);
  });

  it("convertit dueDate en Date", () => {
    const task = CreateTaskSchema.parse({ title: "Livrer", dueDate: tomorrow }) as { dueDate?: Date };
    expect(task.dueDate).toBeInstanceOf(Date);
  });

  it("refuse une date passée avec un message lisible sur dueDate", () => {
    const result = CreateTaskSchema.safeParse({ title: "Livrer", dueDate: yesterday });
    expect(result.success).toBe(false);
    const issue = result.error?.issues.find((i) => i.path.join(".") === "dueDate");
    expect(issue?.message).toMatch(/\w{3,}/);
  });

  it("UpdateTaskSchema valide le statut", () => {
    expect(UpdateTaskSchema.safeParse({ status: "done" }).success).toBe(true);
    expect(UpdateTaskSchema.safeParse({ status: "inconnu" }).success).toBe(false);
  });
});
