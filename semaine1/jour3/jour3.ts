// Jour 3 : génériques et types utilitaires

// Types fournis dans le cours
export type User = { id: number; name: string; email: string };
export type UserUpdate = Partial<Omit<User, "id">>;

export const users: User[] = [
  { id: 1, name: "Ada", email: "ada@example.com" },
  { id: 2, name: "Linus", email: "linus@example.com" },
  { id: 3, name: "Grace", email: "grace@example.com" },
  { id: 4, name: "Pouet", email: "pouet@example.com" },
];

export function indexBy<T, K extends keyof T>(items: T[], key: K): Map<T[K], T> {
  // TODO
  return items.reduce((map, item) => map.set(item[key], item), new Map<T[K], T>);
}

export function applyUpdate(user: User, update: UserUpdate): User {
  // TODO : renvoyer un NOUVEL objet
  return { ...user, ...update } as User;
}
