import { BadFilteredList } from "./BadFilteredList";
import { Clock } from "./Clock";
import { GoodFilteredList } from "./GoodFilteredList";

export default function App() {
  return (
    <div style={{ display: "flex", gap: 32 }}>
      <section>
        <h2>Mauvaise version</h2>
        <BadFilteredList />
      </section>
      <section>
        <h2>Bonne version</h2>
        <GoodFilteredList />
      </section>
      <section>
        <h2>Horloge</h2>
        <Clock />
      </section>
    </div>
  );
}
