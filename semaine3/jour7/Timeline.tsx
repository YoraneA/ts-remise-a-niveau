import { initialItems, initialRange, rows } from "./data";
import { moveItem } from "./moveItem";

// TODO : useState pour les items (et la plage affichée), <TimelineContext> avec onDragEnd / onResizeEnd,
// des composants Row (useRow) et Item (useItem). À chaque fin : setItems(prev => moveItem(prev, ...)) + console.log.
export function Timeline() {
  void initialItems;
  void initialRange;
  void moveItem;
  return (
    <div>
      {rows.map((r) => (
        <div key={r.id}>{r.label}</div>
      ))}
    </div>
  );
}

// Le flux en 6 lignes (glisser -> gestionnaire -> setItems -> nouveau rendu) :
// 1. TODO
