import { useEffect, useState } from "react";

/** Same key and format as the original page, so a saved set on piercewang.com carries over. */
const STORAGE_KEY = "paganini-technique-selection";

/**
 * The selected caprice ids, saved in localStorage.
 *
 * The saved value is read after mount, not during the first render. The page is prerendered with
 * an empty selection, so reading storage during render would cause a hydration mismatch. Nothing is
 * written until the saved value has been read, so the first render can't overwrite it.
 */
export function usePersistedSelection() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (Array.isArray(parsed)) {
        setSelected(new Set(parsed.filter((id): id is string => typeof id === "string")));
      }
    } catch {
      // Unreadable or blocked storage: start with an empty selection.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...selected]));
    } catch {
      // Private mode or full storage: the selection still works for this visit.
    }
  }, [selected, ready]);

  return [selected, setSelected] as const;
}
