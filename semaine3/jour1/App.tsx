import { Counter } from "./Counter";

const initialItems = [
  { id: "a", label: "A" },
  { id: "b", label: "B" },
];

export default function App() {
  // TODO : garder la liste dans un état, bouton « Inverser » qui inverse l'ordre (sans muter le tableau)
  const items = initialItems;

  return (
    <div>
      <button>Inverser</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Counter label={item.label} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Pourquoi key={index} pose problème (2 phrases) :
// TODO
