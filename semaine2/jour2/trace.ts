// Fourni : enregistre et affiche chaque étape traversée par la requête.
export const trace: string[] = [];

export function step(name: string): void {
  trace.push(name);
  console.log(`${trace.length}. ${name}`);
}

export function resetTrace(): void {
  trace.length = 0;
}
