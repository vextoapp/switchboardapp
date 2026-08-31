import { Link, useRouterState } from "@tanstack/react-router";
import {
  FileText,
  Image as ImageIcon,
  Code2,
  Database,
  Repeat,
  X,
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
  Clock,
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
} from "lucide-react";
import { useRecents } from "../hooks/useRecents";
import { usePinned } from "../hooks/usePinned";
import { CommandPaletteTrigger } from "./CommandPalette";
import { formatBytes } from "../lib/format";
import type { RecentTool } from "../lib/recents";
import { Pin, PinOff } from "lucide-react";

const TOOL_NAME: Partial<Record<RecentTool, string>> = {
  "/pdf-to-markdown": "PDF to Markdown",
  "/image-converter": "Image Converter",
  "/markdown-html": "Markdown ↔ HTML",
  "/html-to-markdown": "HTML → Markdown",
  "/markdown-to-pdf": "Markdown → PDF",
  "/csv-json": "CSV ↔ JSON",
  "/json-yaml": "JSON ↔ YAML",
  "/json-toml": "JSON ↔ TOML",
  "/xml-json": "XML ↔ JSON",
  "/json-format": "JSON Formatter",
  "/json-to-ts": "JSON → TypeScript",
  "/curl-to-fetch": "cURL → fetch",
  "/diff": "Diff Viewer",
  "/regex": "Regex Tester",
  "/base64": "Base64",
  "/jwt": "JWT Decoder",
  "/url-encode": "URL Encode",
  "/hash": "Hash (MD5/SHA)",
  "/uuid": "UUID / NanoID",
  "/timestamp": "Timestamp",
  "/color": "Color Converter",
  "/qr": "QR Code",
  "/lorem": "Lorem Ipsum",
  "/password": "Password Generator",
  "/slugify": "Slugify",
  "/case": "Case Converter",
  "/cron": "Cron Explainer",
  "/count": "Word Counter",
  "/markdown-table": "Markdown Table",
  "/sort": "Line Sorter",
  "/escape": "String Escape",
  "/number": "Number Base",
  "/sql-format": "SQL Formatter",
  "/minify": "Minifier",
  "/url-parse": "URL Parser",
  "/csv-xlsx": "CSV ↔ XLSX",
  "/image-to-pdf": "Image → PDF",
  "/svg-png": "SVG ↔ PNG",
  "/exif": "EXIF Viewer",
};

type NavItem = { to: string; label: string; icon: typeof FileText };
type NavGroup = { label: string; items: NavItem[] };

const groups: NavGroup[] = [
  {
    label: "Document",
    items: [
      { to: "/pdf-to-markdown", label: "PDF to Markdown", icon: FileText },
      { to: "/markdown-html", label: "Markdown ↔ HTML", icon: Code2 },
      { to: "/html-to-markdown", label: "HTML → Markdown", icon: FileCode },
      { to: "/markdown-to-pdf", label: "Markdown → PDF", icon: FileText },
    ],
  },
  {
    label: "Media",
    items: [{ to: "/image-converter", label: "Image Converter", icon: ImageIcon }],
  },
  {
    label: "Data",
    items: [
      { to: "/csv-json", label: "CSV ↔ JSON", icon: Database },
      { to: "/json-yaml", label: "JSON ↔ YAML", icon: FileJson },
      { to: "/json-toml", label: "JSON ↔ TOML", icon: Settings2 },
      { to: "/xml-json", label: "XML ↔ JSON", icon: Braces },
      { to: "/json-format", label: "JSON Formatter", icon: BracesIcon },
    ],
  },
  {
    label: "Developer",
    items: [
      { to: "/json-to-ts", label: "JSON → TypeScript", icon: Braces },
      { to: "/curl-to-fetch", label: "cURL → fetch", icon: Terminal },
      { to: "/diff", label: "Diff Viewer", icon: GitCompare },
      { to: "/regex", label: "Regex Tester", icon: Regex },
    ],
  },
  {
    label: "Encode / Generate",
    items: [
      { to: "/base64", label: "Base64", icon: Binary },
      { to: "/jwt", label: "JWT Decoder", icon: KeyRound },
      { to: "/url-encode", label: "URL Encode", icon: Link2 },
      { to: "/hash", label: "Hash (MD5/SHA)", icon: Hash },
      { to: "/uuid", label: "UUID / NanoID", icon: Fingerprint },
      { to: "/timestamp", label: "Timestamp", icon: Clock },
      { to: "/color", label: "Color Converter", icon: Palette },
      { to: "/qr", label: "QR Code", icon: QrCode },
      { to: "/lorem", label: "Lorem Ipsum", icon: Pilcrow },
      { to: "/password", label: "Password Generator", icon: KeyRound2 },
    ],
  },
  {
    label: "Text",
    items: [
      { to: "/slugify", label: "Slugify", icon: LinkIcon },
      { to: "/case", label: "Case Converter", icon: Type },
      { to: "/cron", label: "Cron Explainer", icon: CalendarClock },
      { to: "/count", label: "Word Counter", icon: Tally5 },
      { to: "/markdown-table", label: "Markdown Table", icon: Table },
      { to: "/sort", label: "Line Sorter", icon: ArrowDownUp },
      { to: "/escape", label: "String Escape", icon: Quote },
    ],
  },
  {
    label: "Code",
    items: [
      { to: "/number", label: "Number Base", icon: BinaryIcon },
      { to: "/sql-format", label: "SQL Formatter", icon: DatabaseIcon },
      { to: "/minify", label: "Minifier", icon: Minimize2 },
      { to: "/url-parse", label: "URL Parser", icon: LinkIcon2 },
    ],
  },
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

export function Sidebar({
  open = false,
  onClose,
}: {
  open?: boolean;
  onClose?: () => void;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [recents, clear] = useRecents();
  const { pinned, toggle } = usePinned();

  return (
    <>
      {/* Scrim under drawer on small screens */}
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden animate-fade"
        />
      )}
      <aside
        className={[
          "bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border",
          // Mobile / tablet: fixed off-canvas drawer
          "fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] transform transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
          // Desktop: pinned, no transform
          "lg:static lg:translate-x-0 lg:w-64 lg:shrink-0 lg:transition-none lg:max-w-none",
        ].join(" ")}
      >
      <div className="p-6">
        <Link to="/" className="flex items-center gap-3 group tap">
          <div className="size-8 rounded-lg bg-brand grid place-items-center shadow-lg shadow-brand-glow transition-transform duration-500 ease-out group-hover:rotate-[18deg] group-hover:scale-110">
            <Repeat className="size-4 text-brand-foreground" />
          </div>
          <span className="font-bold tracking-tight transition-transform duration-200 group-hover:translate-x-0.5">Switchboard</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto scrollbar-thin">
        {pinned.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-1.5 px-3 mb-2">
              <Pin className="size-2.5 text-sidebar-foreground/40" />
              <div className="text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground/40">
                Pinned
              </div>
            </div>
            {pinned.map((p) => {
              const Icon = TOOL_ICON[p] ?? FileText;
              const active = pathname === p;
              const name = TOOL_NAME[p] ?? p;
              return (
                <div
                  key={p}
                  className={[
                    "group/item rail relative flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                    active
                      ? "rail-on bg-sidebar-accent text-sidebar-foreground"
                      : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
                  ].join(" ")}
                >
                  <Link to={p} className="flex items-center gap-3 flex-1 min-w-0">
                    <span
                      className={[
                        "size-2 rounded-full transition-all duration-300 shrink-0",
                        active
                          ? "bg-brand shadow-[0_0_10px_var(--color-brand-glow)] scale-110"
                          : "bg-brand/60",
                      ].join(" ")}
                    />
                    <Icon className="size-4 opacity-80 shrink-0" />
                    <span className="truncate">{name}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggle(p);
                    }}
                    aria-label={`Unpin ${name}`}
                    title="Unpin"
                    className="opacity-0 group-hover/item:opacity-100 text-sidebar-foreground/50 hover:text-sidebar-foreground transition-opacity tap"
                  >
                    <PinOff className="size-3" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
        {groups.map((group) => (
          <div key={group.label} className="mb-6">
            <div className="text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground/40 px-3 mb-2">
              {group.label}
            </div>
            {group.items.map((item) => {
              const active = pathname === item.to;
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={[
                    "group/item rail relative flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                    active
                      ? "rail-on bg-sidebar-accent text-sidebar-foreground"
                      : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 hover:translate-x-0.5",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "size-2 rounded-full transition-all duration-300",
                      active
                        ? "bg-brand shadow-[0_0_10px_var(--color-brand-glow)] scale-110"
                        : "bg-sidebar-foreground/20 group-hover/item:bg-sidebar-foreground/40",
                    ].join(" ")}
                  />
                  <Icon
                    className={[
                      "size-4 transition-all duration-300",
                      active ? "opacity-100 text-brand" : "opacity-70 group-hover/item:opacity-100",
                    ].join(" ")}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
        {recents.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between px-3 mb-2">
              <div className="text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground/40">
                Recent
              </div>
              <button
                onClick={clear}
                className="text-[10px] uppercase tracking-wider text-sidebar-foreground/40 hover:text-sidebar-foreground/80 transition-colors flex items-center gap-1"
                aria-label="Clear recents"
              >
                <X className="size-2.5" />
                Clear
              </button>
            </div>
            <div className="space-y-0.5">
              {recents.slice(0, 6).map((r) => {
                const Icon = TOOL_ICON[r.tool];
                return (
                  <Link
                    key={r.id}
                    to={r.tool}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/40 transition-colors min-w-0"
                  >
                    <Icon className="size-3 opacity-60 shrink-0" />
                    <span className="truncate flex-1">{r.name}</span>
                    <span className="text-[10px] font-mono opacity-50 shrink-0">
                      {formatBytes(r.size)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      <div className="p-4 space-y-3">
        <CommandPaletteTrigger />
        <div className="bg-sidebar-accent/40 rounded-xl p-3 border border-sidebar-border">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-semibold text-accent uppercase tracking-wider">
              Ready Offline
            </span>
            <div className="size-1.5 bg-accent rounded-full animate-pulse" />
          </div>
          <p className="text-[11px] text-sidebar-foreground/60 leading-relaxed">
            All processing happens in your browser. Files never leave your device.
          </p>
        </div>
      </div>
    </aside>
    </>
  );
}