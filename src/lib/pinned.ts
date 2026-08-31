import type { RecentTool } from "./recents";

const KEY = "sb.pinned";
const MAX = 12;

type Listener = (pinned: RecentTool[]) => void;
const listeners = new Set<Listener>();

function read(): RecentTool[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RecentTool[];
    return Array.isArray(parsed) ? parsed.slice(0, MAX) : [];
  } catch {
    return [];
  }
}

function write(pinned: RecentTool[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(pinned));
  } catch {
    // ignore quota
  }
  listeners.forEach((l) => l(pinned));
}

export function getPinned(): RecentTool[] {
  return read();
}

export function isPinned(tool: RecentTool): boolean {
  return read().includes(tool);
}

/** Toggle the pin state for a tool. Returns the new pinned state (true = pinned). */
export function togglePin(tool: RecentTool): boolean {
  const current = read();
  const idx = current.indexOf(tool);
  if (idx === -1) {
    const next = [tool, ...current].slice(0, MAX);
    write(next);
    return true;
  }
  const next = current.filter((t) => t !== tool);
  write(next);
  return false;
}

export function subscribePinned(cb: Listener): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}