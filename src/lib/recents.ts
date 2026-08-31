export type RecentTool =
  | "/pdf-to-markdown"
  | "/image-converter"
  | "/markdown-html"
  | "/csv-json"
  | "/json-yaml"
  | "/json-toml"
  | "/xml-json"
  | "/html-to-markdown"
  | "/json-to-ts"
  | "/curl-to-fetch"
  | "/base64"
  | "/jwt"
  | "/url-encode"
  | "/hash"
  | "/uuid"
  | "/timestamp"
  | "/color"
  | "/qr"
  | "/diff"
  | "/regex"
  | "/lorem"
  | "/json-format"
  | "/csv-xlsx"
  | "/image-to-pdf"
  | "/svg-png"
  | "/exif"
  | "/password"
  | "/slugify"
  | "/case"
  | "/cron"
  | "/count"
  | "/markdown-table"
  | "/number"
  | "/sort"
  | "/escape"
  | "/sql-format"
  | "/minify"
  | "/url-parse"
  | "/markdown-to-pdf";

export interface RecentEntry {
  id: string;
  name: string;
  size: number;
  tool: RecentTool;
  addedAt: number;
}

const KEY = "sb.recents";
const MAX = 8;

type Listener = (entries: RecentEntry[]) => void;
const listeners = new Set<Listener>();

function read(): RecentEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RecentEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(entries: RecentEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(entries));
  } catch {
    // ignore quota errors
  }
  listeners.forEach((l) => l(entries));
}

export function getRecents(): RecentEntry[] {
  return read();
}

export function addRecent(entry: Omit<RecentEntry, "id" | "addedAt">) {
  const existing = read();
  const dedupKey = (e: RecentEntry) =>
    `${e.name}::${e.size}::${e.tool}`;
  const next: RecentEntry = {
    ...entry,
    id: Math.random().toString(36).slice(2),
    addedAt: Date.now(),
  };
  const filtered = existing.filter((e) => dedupKey(e) !== dedupKey(next));
  filtered.unshift(next);
  write(filtered.slice(0, MAX));
}

export function clearRecents() {
  write([]);
}

export function subscribeRecents(cb: Listener): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}