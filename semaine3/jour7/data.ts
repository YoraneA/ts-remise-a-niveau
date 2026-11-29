export type Span = { start: number; end: number };
export type Item = { id: string; rowId: string; span: Span };
export type Row = { id: string; label: string };

const HOUR = 60 * 60 * 1000;
export const DAY_START = new Date("2025-01-31T08:00:00").getTime();

export const initialRange: Span = { start: DAY_START, end: DAY_START + 10 * HOUR };

export const rows: Row[] = [
  { id: "row-1", label: "Salle A" },
  { id: "row-2", label: "Salle B" },
];

export const initialItems: Item[] = [
  { id: "item-1", rowId: "row-1", span: { start: DAY_START + 1 * HOUR, end: DAY_START + 3 * HOUR } },
  { id: "item-2", rowId: "row-1", span: { start: DAY_START + 4 * HOUR, end: DAY_START + 5 * HOUR } },
  { id: "item-3", rowId: "row-2", span: { start: DAY_START + 2 * HOUR, end: DAY_START + 6 * HOUR } },
];
