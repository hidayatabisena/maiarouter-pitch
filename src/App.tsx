import { useMemo, useState, useEffect, useCallback } from "react";
import Deck from "./deck/Deck";
import slides from "./slides";

export default function App() {
  const total = useMemo(() => slides.length, []);
  const [printMode, setPrintMode] = useState(false);

  useEffect(() => {
    const beforePrint = () => setPrintMode(true);
    const afterPrint = () => setPrintMode(false);
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  const togglePrint = useCallback(() => setPrintMode((mode) => !mode), []);

  return (
    <Deck
      slides={slides}
      total={total}
      printMode={printMode}
      onTogglePrint={togglePrint}
    />
  );
}
