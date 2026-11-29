// Jour 2 : narrowing, `unknown`, `as const`, `satisfies`
import { runIfMain } from "../run-if-main.js";

// Code fourni dans le cours
export const ROLES = ["admin", "editor", "viewer"] as const;
export type Role = (typeof ROLES)[number];

export function readAge(input: unknown): number {
  // TODO : renvoyer input.age si input est un objet { age: number }, sinon lever une Error
    if (
        input
        && typeof input === "object"
        && "age" in input
        && typeof input.age === "number"
    ) {
        return input.age;
    }

    throw new Error("TODO");
}

export function isRole(x: unknown): x is Role {
  // TODO : utiliser ROLES
  return typeof x === "string"
    && ROLES.includes(x as Role) ;
}

runIfMain(import.meta.url, () => {
  // TODO : essayer les 5 cas de l'énoncé et afficher les résultats
});

// unknown vs any (3 phrases) :
// TODO
