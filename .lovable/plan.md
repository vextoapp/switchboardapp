## Status check
Three of the four features already exist in the codebase:

- **⌘K palette** — `src/components/CommandPalette.tsx` is wired up with ⌘K/Ctrl+K + `/` shortcut, recents, actions, and a trigger button in the sidebar.
- **Persist last input per tool** — `TextConverterShell` already hydrates from `localStorage["sb.input.<path>"]` and writes back (debounced 300 ms, 200 KB cap).
- **Per-tool sample data button** — All 19 text routes already pass a `sample` prop; the shell renders a `Sparkles` "Sample" button next to Paste.

The missing piece is **pinned tools**. That's what this plan builds.

## Goal
Let users pin any tool from inside the tool itself. Pinned tools surface at the top of the sidebar, at the top of the command palette, and on the home grid.

## New files
1. `src/lib/pinned.ts` — mirrors `recents.ts`. Stores an ordered array of `RecentTool` paths in `localStorage["sb.pinned"]` with `getPinned() / togglePin(path) / isPinned(path) / subscribePinned(cb)`. Cap at 12.
2. `src/hooks/usePinned.ts` — returns `[pinned, togglePin, isPinned]`. SSR-safe (initial `[]`, hydrate in effect, subscribe).
3. `src/components/PinButton.tsx` — small icon-only button (`Pin` / `PinOff` from lucide) with `aria-label`, tooltip via `title`, and a toast on toggle.

## Updates
4. `src/components/ConverterHeader.tsx` — add optional `toolPath?: RecentTool` prop. When present, render `<PinButton />` next to the title.
5. `src/components/TextConverterShell.tsx` — forward `toolPath` to `ConverterHeader`.
6. `src/components/Sidebar.tsx` — if `pinned.length > 0`, render a "Pinned" group at the top (above "Document") that lists those tools using the same Link styling, with a small pin icon on the right that unpins on click.
7. `src/components/CommandPalette.tsx` — render a "Pinned" group at the top of the list when non-empty. Add an action "Pin / Unpin current tool" when the current route is a tool.
8. `src/routes/index.tsx` — if pinned.length > 0, render a "Pinned" row of cards (reusing the existing tool card style) above the main grid.
9. Routes that import `ConverterHeader` directly (21 files: case, color, count, cron, csv-xlsx, diff, exif, image-converter, image-to-pdf, lorem, number, password, pdf-to-markdown, qr, regex, svg-png, timestamp, url-parse, uuid) — add `toolPath="/<path>"` prop. Mechanical edit per file.

## Out of scope
- No new dependencies.
- No changes to recents logic.
- Sample buttons / palette / persistence already work and are not modified.

## Verification
Manual smoke check from the preview: open `/json-format`, click pin, verify it shows up in the sidebar "Pinned" group and the command palette; refresh to confirm persistence; click unpin to remove.