// Fourni : compte les rendus de chaque ligne (utilisé par le test).
export const renderCounts = new Map<number, number>();

export function countRender(id: number): void {
  renderCounts.set(id, (renderCounts.get(id) ?? 0) + 1);
}

export function resetRenderCounts(): void {
  renderCounts.clear();
}
