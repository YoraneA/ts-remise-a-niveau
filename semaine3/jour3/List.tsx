import { Row } from "./Row";
import { rows } from "./rows";

// TODO : état selected (number | null), onSelect stabilisé avec useCallback (version 2)
export function List() {
  return (
    <ul>
      {rows.map((r) => (
        <Row key={r.id} id={r.id} label={r.label} selected={false} onSelect={() => {}} />
      ))}
    </ul>
  );
}

// Pourquoi la version (3) annule l'effet de memo :
// TODO
