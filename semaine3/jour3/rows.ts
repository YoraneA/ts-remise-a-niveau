export type RowData = { id: number; label: string };

export const rows: RowData[] = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1, label: `Ligne ${i + 1}` }));
