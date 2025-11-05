import { useEffect, useState, useCallback } from "react";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function parseHash(): number {
  const hash = window.location.hash || "";
  const match = hash.match(/#\/(\d+)/);
  if (!match) return 0;
  const n = parseInt(match[1], 10);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Sync current slide index with location.hash in form "#/0", "#/1", ...
 * Ensures the index is clamped within [0, max-1].
 */
export function useHashIndex(max: number) {
  const [index, setIndexState] = useState<number>(() =>
    clamp(parseHash(), 0, Math.max(0, max - 1))
  );

  useEffect(() => {
    const next = clamp(index, 0, Math.max(0, max - 1));
    const targetHash = `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, [index, max]);

  useEffect(() => {
    const onHashChange = () => {
      const n = clamp(parseHash(), 0, Math.max(0, max - 1));
      setIndexState(n);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [max]);

  const setIndex = useCallback(
    (value: number) => setIndexState(clamp(value, 0, Math.max(0, max - 1))),
    [max]
  );
  const next = useCallback(() => setIndex(index + 1), [index, setIndex]);
  const prev = useCallback(() => setIndex(index - 1), [index, setIndex]);
  const first = useCallback(() => setIndex(0), [setIndex]);
  const last = useCallback(() => setIndex(max - 1), [max, setIndex]);

  return { index, setIndex, next, prev, first, last, max };
}

export default useHashIndex;
