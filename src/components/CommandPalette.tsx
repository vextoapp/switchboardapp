import { useEffect, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
  FileText,
  Image as ImageIcon,
  Code2,
  Database,
  Home,
  Trash2,
  Clock,
  FileJson,
  Settings2,
  FileCode,
  Braces,
  Terminal,
  Binary,
  KeyRound,
  Link2,
  Hash,
  Fingerprint,
  Palette,
  QrCode,
  GitCompare,
  Regex,
  Pilcrow,
  Braces as BracesIcon,
  FileSpreadsheet,
  FilePlus,
  ImageDown,
  MapPin,
  KeyRound as KeyRound2,
  Link as LinkIcon,
  Type,
  CalendarClock,
  Tally5,
  Table,
  Binary as BinaryIcon,
  ArrowDownUp,
  Quote,
  Database as DatabaseIcon,
  Minimize2,
  Link as LinkIcon2,
  Pin,
  PinOff,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./ui/command";
import { useRecents } from "../hooks/useRecents";
import { usePinned } from "../hooks/usePinned";
import type { RecentTool } from "../lib/recents";
import { formatBytes } from "../lib/format";

const TOOLS: { to: RecentTool; label: string; icon: typeof FileText; hint: string }[] = [
  { to: "/pdf-to-markdown", label: "PDF to Markdown", icon: FileText, hint: "Extract text + OCR" },
  { to: "/image-converter", label: "Image Converter", icon: ImageIcon, hint: "WebP, PNG, JPG, batch" },
  { to: "/markdown-html", label: "Markdown ↔ HTML", icon: Code2, hint: "Two-way with preview" },
  { to: "/html-to-markdown", label: "HTML → Markdown", icon: FileCode, hint: "Clean MD from messy HTML" },
  { to: "/markdown-to-pdf", label: "Markdown → PDF", icon: FileText, hint: "Paginated .md to PDF" },
  { to: "/csv-json", label: "CSV ↔ JSON", icon: Database, hint: "Tabular data" },
  { to: "/json-yaml", label: "JSON ↔ YAML", icon: FileJson, hint: "Two-way" },
  { to: "/json-toml", label: "JSON ↔ TOML", icon: Settings2, hint: "Config formats" },
  { to: "/xml-json", label: "XML ↔ JSON", icon: Braces, hint: "Attribute-aware" },
  { to: "/json-to-ts", label: "JSON → TypeScript", icon: Braces, hint: "Infer interfaces" },
  { to: "/curl-to-fetch", label: "cURL → fetch", icon: Terminal, hint: "JS request code" },
  { to: "/base64", label: "Base64 ↔ Text", icon: Binary, hint: "Encode / decode" },
  { to: "/jwt", label: "JWT Decoder", icon: KeyRound, hint: "Inspect & verify" },
  { to: "/url-encode", label: "URL Encoder", icon: Link2, hint: "Encode / decode" },
  { to: "/hash", label: "Hash Generator", icon: Hash, hint: "MD5, SHA-1…512" },
  { to: "/uuid", label: "UUID / NanoID", icon: Fingerprint, hint: "Bulk generate" },
  { to: "/timestamp", label: "Timestamp", icon: Clock, hint: "Unix ↔ ISO" },
  { to: "/color", label: "Color Converter", icon: Palette, hint: "HEX, RGB, OKLCH" },
  { to: "/qr", label: "QR Code Generator", icon: QrCode, hint: "URL, WiFi, vCard" },
  { to: "/diff", label: "Diff Viewer", icon: GitCompare, hint: "Text & JSON diff" },
  { to: "/regex", label: "Regex Tester", icon: Regex, hint: "Live matches" },
  { to: "/lorem", label: "Lorem Ipsum", icon: Pilcrow, hint: "Placeholder text" },
  { to: "/json-format", label: "JSON Formatter", icon: BracesIcon, hint: "Pretty / minify" },
  { to: "/csv-xlsx", label: "CSV ↔ XLSX", icon: FileSpreadsheet, hint: "Spreadsheet round-trip" },
  { to: "/image-to-pdf", label: "Image → PDF", icon: FilePlus, hint: "Multi-page from images" },
  { to: "/svg-png", label: "SVG ↔ PNG", icon: ImageDown, hint: "Rasterize / optimize" },
  { to: "/exif", label: "EXIF Viewer", icon: MapPin, hint: "Inspect & strip metadata" },
  { to: "/password", label: "Password Generator", icon: KeyRound2, hint: "Strong random + entropy" },
  { to: "/slugify", label: "Slugify", icon: LinkIcon, hint: "URL slug generator" },
  { to: "/case", label: "Case Converter", icon: Type, hint: "camel, snake, kebab…" },
  { to: "/cron", label: "Cron Explainer", icon: CalendarClock, hint: "Cron to English + next runs" },
  { to: "/count", label: "Word Counter", icon: Tally5, hint: "Words, chars, reading time" },
  { to: "/markdown-table", label: "Markdown Table", icon: Table, hint: "CSV/TSV → MD table" },
  { to: "/number", label: "Number Base", icon: BinaryIcon, hint: "Bin · Oct · Dec · Hex + bitwise" },
  { to: "/sort", label: "Line Sorter", icon: ArrowDownUp, hint: "Sort, dedupe, shuffle" },
  { to: "/escape", label: "String Escape", icon: Quote, hint: "HTML / JS / CSS / SQL / URL" },
  { to: "/sql-format", label: "SQL Formatter", icon: DatabaseIcon, hint: "Pretty-print SQL dialects" },
  { to: "/minify", label: "Minifier", icon: Minimize2, hint: "JS / CSS / HTML minify" },
  { to: "/url-parse", label: "URL Parser", icon: LinkIcon2, hint: "Decompose & edit URL" },
];

const TOOL_ICON: Record<RecentTool, typeof FileText> = {
  "/pdf-to-markdown": FileText,
  "/image-converter": ImageIcon,
  "/markdown-html": Code2,
  "/markdown-to-pdf": FileText,
  "/csv-json": Database,
  "/json-yaml": FileJson,
  "/json-toml": Settings2,
  "/xml-json": Braces,
  "/html-to-markdown": FileCode,
  "/json-to-ts": Braces,
  "/curl-to-fetch": Terminal,
  "/base64": Binary,
  "/jwt": KeyRound,
  "/url-encode": Link2,
  "/hash": Hash,
  "/uuid": Fingerprint,
  "/timestamp": Clock,
  "/color": Palette,
  "/qr": QrCode,
  "/diff": GitCompare,
  "/regex": Regex,
  "/lorem": Pilcrow,
  "/json-format": BracesIcon,
  "/csv-xlsx": FileSpreadsheet,
  "/image-to-pdf": FilePlus,
  "/svg-png": ImageDown,
  "/exif": MapPin,
  "/password": KeyRound2,
  "/slugify": LinkIcon,
  "/case": Type,
  "/cron": CalendarClock,
  "/count": Tally5,
  "/markdown-table": Table,
  "/number": BinaryIcon,
  "/sort": ArrowDownUp,
  "/escape": Quote,
  "/sql-format": DatabaseIcon,
  "/minify": Minimize2,
  "/url-parse": LinkIcon2,
};

const TOOL_LABEL: Record<RecentTool, string> = {
  "/pdf-to-markdown": "PDF",
  "/image-converter": "Image",
  "/markdown-html": "Markdown",
  "/markdown-to-pdf": "PDF",
  "/csv-json": "CSV",
  "/json-yaml": "YAML",
  "/json-toml": "TOML",
  "/xml-json": "XML",
  "/html-to-markdown": "HTML",
  "/json-to-ts": "TS",
  "/curl-to-fetch": "cURL",
  "/base64": "Base64",
  "/jwt": "JWT",
  "/url-encode": "URL",
  "/hash": "Hash",
  "/uuid": "UUID",
  "/timestamp": "Time",
  "/color": "Color",
  "/qr": "QR",
  "/diff": "Diff",
  "/regex": "Regex",
  "/lorem": "Lorem",
  "/json-format": "JSON",
  "/csv-xlsx": "XLSX",
  "/image-to-pdf": "PDF",
  "/svg-png": "SVG",
  "/exif": "EXIF",
  "/password": "Pwd",
  "/slugify": "Slug",
  "/case": "Case",
  "/cron": "Cron",
  "/count": "Count",
  "/markdown-table": "MD",
  "/number": "Base",
  "/sort": "Sort",
  "/escape": "Esc",
  "/sql-format": "SQL",
  "/minify": "Min",
  "/url-parse": "URL",
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [recents, clear] = useRecents();
  const { pinned, toggle, isPinned } = usePinned();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const currentTool = TOOLS.find((t) => t.to === pathname);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isCmdK = (e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey);
      const target = e.target as HTMLElement | null;
      const inField =
        !!target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isCmdK) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !inField) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (to: RecentTool | "/") => {
    setOpen(false);
    navigate({ to });
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to a tool, find a recent file…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        {pinned.length > 0 && (
          <>
            <CommandGroup heading="Pinned">
              {pinned.map((p) => {
                const tool = TOOLS.find((t) => t.to === p);
                const Icon = TOOL_ICON[p];
                const label = tool?.label ?? p;
                return (
                  <CommandItem
                    key={p}
                    value={`pinned ${label}`}
                    onSelect={() => go(p)}
                  >
                    <Icon className="size-4 opacity-70" />
                    <span>{label}</span>
                    <Pin className="ml-auto size-3 text-brand" />
                  </CommandItem>
                );
              })}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}
        <CommandGroup heading="Tools">
          {TOOLS.map((t) => {
            const Icon = t.icon;
            return (
              <CommandItem
                key={t.to}
                value={`tool ${t.label}`}
                onSelect={() => go(t.to)}
              >
                <Icon className="size-4 opacity-70" />
                <span>{t.label}</span>
                <span className="ml-auto text-xs text-muted-foreground">{t.hint}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        {recents.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Recent files">
              {recents.map((r) => {
                const Icon = TOOL_ICON[r.tool];
                return (
                  <CommandItem
                    key={r.id}
                    value={`recent ${r.name} ${r.tool}`}
                    onSelect={() => go(r.tool)}
                  >
                    <Icon className="size-4 opacity-70" />
                    <span className="truncate">{r.name}</span>
                    <CommandShortcut>
                      {TOOL_LABEL[r.tool]} · {formatBytes(r.size)}
                    </CommandShortcut>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </>
        )}

        <CommandSeparator />
        <CommandGroup heading="Actions">
          {currentTool && (
            <CommandItem
              value={`action pin ${currentTool.label}`}
              onSelect={() => {
                toggle(currentTool.to);
                setOpen(false);
              }}
            >
              {isPinned(currentTool.to) ? (
                <PinOff className="size-4 opacity-70" />
              ) : (
                <Pin className="size-4 opacity-70" />
              )}
              <span>
                {isPinned(currentTool.to) ? "Unpin" : "Pin"} {currentTool.label}
              </span>
            </CommandItem>
          )}
          <CommandItem value="action home" onSelect={() => go("/")}>
            <Home className="size-4 opacity-70" />
            <span>Go home</span>
          </CommandItem>
          {recents.length > 0 && (
            <CommandItem
              value="action clear recents"
              onSelect={() => {
                clear();
              }}
            >
              <Trash2 className="size-4 opacity-70" />
              <span>Clear recent files</span>
              <CommandShortcut>
                <Clock className="size-3" />
              </CommandShortcut>
            </CommandItem>
          )}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function CommandPaletteTrigger({ className }: { className?: string }) {
  const [isMac, setIsMac] = useState(false);
  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        // Synthesize a Cmd+K keydown so the palette opens via its own listener.
        window.dispatchEvent(
          new KeyboardEvent("keydown", { key: "k", metaKey: true, ctrlKey: true }),
        );
      }}
      className={
        className ??
        "flex items-center gap-2 text-[11px] font-mono px-2 py-1 rounded-md bg-sidebar-accent/40 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/60 transition-colors border border-sidebar-border"
      }
    >
      <span>Quick jump</span>
      <kbd className="px-1.5 py-0.5 rounded bg-sidebar/80 text-[10px] font-semibold">
        {isMac ? "⌘K" : "Ctrl K"}
      </kbd>
    </button>
  );
}