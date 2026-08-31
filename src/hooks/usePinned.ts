import { useEffect, useState, useCallback } from "react";
import {
  getPinned,
  subscribePinned,
  togglePin as togglePinLib,
} from "../lib/pinned";
import type { RecentTool } from "../lib/recents";

export function usePinned() {
  const [pinned, setPinned] = useState<RecentTool[]>([]);

  useEffect(() => {
    setPinned(getPinned());
    return subscribePinned(setPinned);
  }, []);

  const toggle = useCallback((tool: RecentTool) => togglePinLib(tool), []);
  const isPinned = useCallback(
    (tool: RecentTool) => pinned.includes(tool),
    [pinned],
  );

  return { pinned, toggle, isPinned };
}