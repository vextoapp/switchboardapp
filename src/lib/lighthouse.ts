// Product events for Lighthouse (lighthouse.vexto.app), loaded in __root.tsx. Cookie-free; it sends
// nothing from localhost. Props carry only the tool's path, never file names or contents.
type Lighthouse = { track(name: string, props?: Record<string, string | number>): void };

function track(name: "file_added" | "file_converted", tool: string): void {
  (globalThis as { window?: { lighthouse?: Lighthouse } }).window?.lighthouse?.track(name, { tool });
}

const addedOn = new Set<string>();
let lastConverted = 0;

/** Someone gave a tool its input (file, paste or typing). Counted once per tool per page load. */
export function fileAdded(): void {
  const tool = window.location.pathname;
  if (addedOn.has(tool)) return;
  addedOn.add(tool);
  track("file_added", tool);
}

/** A result was copied or downloaded. Batches (several files from one click) count once. */
export function converted(): void {
  const now = Date.now();
  if (now - lastConverted < 1500) return;
  lastConverted = now;
  track("file_converted", window.location.pathname);
}
