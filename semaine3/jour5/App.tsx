import { useState } from "react";
import { DeferredSearch } from "./DeferredSearch";
import { DirectSearch } from "./DirectSearch";
import { MountLogger } from "./MountLogger";

export default function App() {
  const [version, setVersion] = useState<"direct" | "deferred">("direct");
  return (
    <div>
      <MountLogger />
      <button onClick={() => setVersion(version === "direct" ? "deferred" : "direct")}>
        Version : {version} (changer)
      </button>
      {version === "direct" ? <DirectSearch /> : <DeferredSearch />}
    </div>
  );
}
