import { countRender } from "./renderCounter";

export type RowProps = {
  id: number;
  label: string;
  selected: boolean;
  onSelect: (id: number) => void;
};

// TODO : appeler countRender(id), afficher un <li> cliquable (aria-selected={selected}) qui appelle onSelect(id)
// puis, version 2 : envelopper dans memo
export function Row({ id, label }: RowProps) {
  void countRender;
  return <li data-id={id}>{label}</li>;
}
