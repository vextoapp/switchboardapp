import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import {
  Check,
  Copy,
  ArrowLeftRight,
  Upload,
  Download,
  Clipboard,
  Sparkles,
  Share2,
  X,
} from "lucide-react";
import { ConverterHeader } from "./ConverterHeader";
import { addRecent } from "../lib/recents";
import type { RecentTool } from "../lib/recents";
import { converted, fileAdded } from "@/lib/lighthouse";

export interface TextConverterShellProps {
  title: string;
  toolPath: RecentTool;
  input: string;
  onInputChange: (v: string) => void;
  output: string;
  error?: string | null;
  info?: string | null;
  leftLabel: string;
  rightLabel: string;
  downloadName: string;
  downloadMime?: string;
  fileAccept?: string;
  onSwap?: () => void;
  onLoadFile?: (file: File, text: string) => void;
  options?: ReactNode;
  headerActions?: ReactNode;
  renderOutput?: (text: string) => ReactNode;
  rightHeaderExtras?: ReactNode;
  placeholder?: string;
  /** Optional sample text. Adds a "Sample" button that loads it into the input. */
  sample?: string;
  /** Show a "Share" button that encodes the current input into the URL. Defaults to true. */
  shareable?: boolean;
  /** Disable input persistence in localStorage. Defaults to false (persisted). */
  disablePersist?: boolean;
}

function encodeInput(s: string): string {
  try {
    const bytes = new TextEncoder().encode(s);
    let bin = "";
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

function decodeInput(s: string): string | null {
  try {
    const pad = s.length % 4 === 0 ? "" : "=".repeat(4 - (s.length % 4));
    const b64 = (s + pad).replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

export function TextConverterShell(props: TextConverterShellProps) {
  const {
    title,
    toolPath,
    input,
    onInputChange,
    output,
    error,
    info,
    leftLabel,
    rightLabel,
    downloadName,
    downloadMime = "text/plain",
    fileAccept,
    onSwap,
    onLoadFile,
    options,
    headerActions,
    renderOutput,
    rightHeaderExtras,
    placeholder,
    sample,
    shareable = true,
    disablePersist = false,
  } = props;

  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);
  const hydratedRef = useRef(false);
  const persistKey = `sb.input.${toolPath}`;

  // Hydrate from URL hash (?#in=...) first, then localStorage.
  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;
    if (typeof window === "undefined") return;
    try {
      const hash = window.location.hash.replace(/^#/, "");
      const params = new URLSearchParams(hash);
      const shared = params.get("in");
      if (shared) {
        const decoded = decodeInput(shared);
        if (decoded !== null) {
          onInputChange(decoded);
          // clear hash so refreshes don't override edits
          history.replaceState(null, "", window.location.pathname + window.location.search);
          return;
        }
      }
      if (!disablePersist) {
        const raw = window.localStorage.getItem(persistKey);
        if (raw) {
          const parsed = JSON.parse(raw) as string;
          if (typeof parsed === "string" && parsed.length > 0) onInputChange(parsed);
        }
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist input on change (debounced).
  useEffect(() => {
    if (disablePersist || !hydratedRef.current) return;
    if (typeof window === "undefined") return;
    const id = window.setTimeout(() => {
      try {
        if (input.length === 0) window.localStorage.removeItem(persistKey);
        else if (input.length < 200_000)
          window.localStorage.setItem(persistKey, JSON.stringify(input));
      } catch {
        // ignore quota
      }
    }, 300);
    return () => window.clearTimeout(id);
  }, [input, persistKey, disablePersist]);

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    converted();
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    if (!output) return;
    const blob = new Blob([output], { type: downloadMime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = downloadName;
    a.click();
    converted();
    URL.revokeObjectURL(a.href);
  };

  const loadFile = useCallback(async (f: File | null | undefined) => {
    if (!f) return;
    const text = await f.text();
    onInputChange(text);
    fileAdded();
    onLoadFile?.(f, text);
    addRecent({ name: f.name, size: f.size, tool: toolPath });
    toast.success(`Loaded ${f.name}`);
  }, [onInputChange, onLoadFile, toolPath]);

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onInputChange(text);
        fileAdded();
        toast.success("Pasted from clipboard");
      }
    } catch {
      toast.error("Clipboard access denied");
    }
  };

  const loadSample = () => {
    if (sample !== undefined) onInputChange(sample);
  };

  const clear = () => onInputChange("");

  const share = async () => {
    if (!input) return;
    const enc = encodeInput(input);
    // ~8 KB hard cap to keep URLs sane
    if (enc.length > 8000) {
      toast.error("Input too large to share via URL");
      return;
    }
    const url = `${window.location.origin}${window.location.pathname}#in=${enc}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Share link copied");
    } catch {
      window.prompt("Copy share link:", url);
    }
  };

  // Global keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      if (e.key === "s" || e.key === "S") {
        if (e.shiftKey) return;
        e.preventDefault();
        download();
      } else if (e.shiftKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        void copy();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [output, downloadName, downloadMime]);

  return (
    <>
      <ConverterHeader
        title={title}
        toolPath={toolPath}
        actions={
          <div className="flex items-center gap-2">
            {headerActions}
            {sample !== undefined && (
              <button
                onClick={loadSample}
                className="tap flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
                title="Load sample input"
              >
                <Sparkles className="size-3.5" />
                Sample
              </button>
            )}
            <button
              onClick={pasteFromClipboard}
              className="tap flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
              title="Paste from clipboard"
            >
              <Clipboard className="size-3.5" />
              Paste
            </button>
            {fileAccept && (
              <>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="tap flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors"
                >
                  <Upload className="size-3.5" />
                  Load
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  aria-label="Upload a file to convert"
                  accept={fileAccept}
                  className="hidden"
                  onChange={(e) => loadFile(e.target.files?.[0])}
                />
              </>
            )}
            {shareable && (
              <button
                onClick={share}
                disabled={!input}
                className="tap flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground disabled:opacity-40"
                title="Copy share link (encodes input in URL)"
              >
                <Share2 className="size-3.5" />
                Share
              </button>
            )}
            {onSwap && (
              <button
                onClick={onSwap}
                className="tap flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand-soft text-brand hover:bg-brand hover:text-brand-foreground transition-colors"
              >
                <ArrowLeftRight className="size-3.5" />
                Swap
              </button>
            )}
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scrollbar-thin">
        <div className="max-w-6xl mx-auto space-y-4">
          {(options || info) && (
            <div className="flex flex-wrap items-center gap-4 px-4 py-3 bg-card/60 backdrop-blur border border-border rounded-xl text-xs">
              {options}
              {info && (
                <span className="ml-auto text-[11px] font-mono text-muted-foreground">
                  {info}
                </span>
              )}
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[55vh] lg:h-[60vh]">
            <div
              className={[
                "relative flex flex-col bg-card/60 backdrop-blur border rounded-2xl overflow-hidden transition-colors min-h-[40vh] lg:min-h-0",
                dragging ? "border-brand" : "border-border",
              ].join(" ")}
              onDragEnter={(e) => {
                if (!fileAccept) return;
                e.preventDefault();
                dragDepth.current += 1;
                setDragging(true);
              }}
              onDragOver={(e) => {
                if (!fileAccept) return;
                e.preventDefault();
              }}
              onDragLeave={(e) => {
                if (!fileAccept) return;
                e.preventDefault();
                dragDepth.current = Math.max(0, dragDepth.current - 1);
                if (dragDepth.current === 0) setDragging(false);
              }}
              onDrop={(e) => {
                if (!fileAccept) return;
                e.preventDefault();
                dragDepth.current = 0;
                setDragging(false);
                const f = e.dataTransfer.files?.[0];
                if (f) void loadFile(f);
              }}
            >
              <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    {leftLabel} Input
                  </span>
                  {input.length > 0 && (
                    <button
                      onClick={clear}
                      className="tap flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-destructive transition-colors"
                      title="Clear input"
                    >
                      <X className="size-3" />
                      Clear
                    </button>
                  )}
                </div>
              </div>
              <textarea
                value={input}
                onChange={(e) => {
                  onInputChange(e.target.value);
                  fileAdded();
                }}
                spellCheck={false}
                placeholder={placeholder}
                className="flex-1 p-4 font-mono text-[13px] resize-none bg-transparent outline-none leading-relaxed scrollbar-thin"
              />
              {dragging && fileAccept && (
                <div className="absolute inset-0 pointer-events-none bg-brand-soft/60 backdrop-blur-sm border-2 border-dashed border-brand rounded-2xl grid place-items-center animate-fade">
                  <div className="flex flex-col items-center gap-2 text-brand">
                    <Upload className="size-8 animate-pop" />
                    <span className="text-sm font-semibold">Drop file to load</span>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden min-h-[40vh] lg:min-h-0">
              <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  {rightLabel} Output
                </span>
                <div className="flex items-center gap-1">
                  {rightHeaderExtras}
                  <button
                    onClick={copy}
                    disabled={!output}
                    className="tap flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md hover:bg-surface-muted transition-colors disabled:opacity-40"
                  >
                    {copied ? (
                      <Check className="size-3.5 text-accent animate-pop" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>
                  <button
                    onClick={download}
                    disabled={!output}
                    aria-label="Download output"
                    className="tap flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md bg-foreground text-background hover:opacity-90 transition-opacity disabled:opacity-40"
                  >
                    <Download className="size-3.5" />
                  </button>
                </div>
              </div>
              {error ? (
                <div className="p-4 text-sm text-destructive font-mono whitespace-pre-wrap animate-fade">
                  {error}
                </div>
              ) : renderOutput ? (
                <div className="flex-1 overflow-auto scrollbar-thin">{renderOutput(output)}</div>
              ) : (
                <pre className="flex-1 overflow-auto scrollbar-thin p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words">
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}