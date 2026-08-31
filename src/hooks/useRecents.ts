import { useEffect, useState } from "react";
import { clearRecents, getRecents, subscribeRecents, type RecentEntry } from "../lib/recents";

export function useRecents(): [RecentEntry[], () => void] {
  const [entries, setEntries] = useState<RecentEntry[]>([]);

  useEffect(() => {
    setEntries(getRecents());
    return subscribeRecents(setEntries);
  }, []);

  return [entries, clearRecents];
}