import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { downloadZip } from "client-zip";
import { ConverterHeader } from "../components/ConverterHeader";
import { DropZone } from "../components/DropZone";
import { FileCard } from "../components/FileCard";
import { EmptyState } from "../components/EmptyState";
import { convertImage, FORMAT_EXT, type ImageFormat, type ImageConvertResult } from "../lib/converters/image-convert";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { formatBytes, stripExt } from "../lib/format";
import { addRecent } from "../lib/recents";
import { Download, Image as ImageIcon, X, Package } from "lucide-react";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/image-converter")({
  head: () => ({
    meta: [
      { title: "Image Converter | Switchboard" },
      { name: "description", content: "Convert images between WebP, PNG and JPG in your browser." },
      { property: "og:title", content: "Image Converter | Switchboard" },
      { property: "og:description", content: "Local image format conversion." },
      { property: "og:url", content: "https://switchboard.vexto.app/image-converter" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/image-converter" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Image Converter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: ImageConverterPage,
});

interface Item {
  id: string;
  file: File;
  originalUrl: string;
  result: ImageConvertResult | null;
  error: string | null;
  busy: boolean;
}

function ImageConverterPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [format, setFormat] = useLocalStorageState<ImageFormat>("sb.img.format", "image/webp");
  const [quality, setQuality] = useLocalStorageState<number>("sb.img.quality", 0.85);
  const [maxW, setMaxW] = useLocalStorageState<number>("sb.img.maxW", 0);
  const [maxH, setMaxH] = useLocalStorageState<number>("sb.img.maxH", 0);

  const convertOne = async (
    file: File,
    fmt: ImageFormat,
    q: number,
    mw: number,
    mh: number,
  ) =>
    convertImage(file, {
      format: fmt,
      quality: q,
      maxWidth: mw > 0 ? mw : undefined,
      maxHeight: mh > 0 ? mh : undefined,
    });

  const runItem = async (item: Item, fmt: ImageFormat, q: number, mw: number, mh: number) => {
    setItems((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, busy: true, error: null } : p)),
    );
    try {
      const r = await convertOne(item.file, fmt, q, mw, mh);
      setItems((prev) =>
        prev.map((p) => {
          if (p.id !== item.id) return p;
          if (p.result) URL.revokeObjectURL(p.result.url);
          return { ...p, result: r, busy: false };
        }),
      );
    } catch (e) {
      setItems((prev) =>
        prev.map((p) =>
          p.id === item.id
            ? { ...p, busy: false, error: e instanceof Error ? e.message : "Conversion failed" }
            : p,
        ),
      );
    }
  };

  const runAll = async (
    list: Item[],
    fmt = format,
    q = quality,
    mw = maxW,
    mh = maxH,
  ) => {
    for (const it of list) {
      await runItem(it, fmt, q, mw, mh);
    }
  };

  const handleFiles = async (files: File[]) => {
    const newItems: Item[] = files.map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 7)}`,
      file,
      originalUrl: URL.createObjectURL(file),
      result: null,
      error: null,
      busy: true,
    }));
    setItems((prev) => [...prev, ...newItems]);
    for (const f of files) {
      addRecent({ name: f.name, size: f.size, tool: "/image-converter" });
    }
    await runAll(newItems);
  };

  const reconvertAll = async (fmt: ImageFormat, q: number, mw: number, mh: number) => {
    if (items.length === 0) return;
    await runAll(items, fmt, q, mw, mh);
  };

  const onFormatChange = (f: ImageFormat) => {
    setFormat(f);
    void reconvertAll(f, quality, maxW, maxH);
  };
  const onQualityChange = (q: number) => {
    setQuality(q);
    if (format !== "image/png") void reconvertAll(format, q, maxW, maxH);
  };
  const onResizeChange = (mw: number, mh: number) => {
    setMaxW(mw);
    setMaxH(mh);
  };
  const applyResize = () => void reconvertAll(format, quality, maxW, maxH);

  const removeItem = (id: string) => {
    setItems((prev) => {
      const next = prev.filter((p) => {
        if (p.id !== id) return true;
        URL.revokeObjectURL(p.originalUrl);
        if (p.result) URL.revokeObjectURL(p.result.url);
        return false;
      });
      return next;
    });
  };

  const clearAll = () => {
    items.forEach((p) => {
      URL.revokeObjectURL(p.originalUrl);
      if (p.result) URL.revokeObjectURL(p.result.url);
    });
    setItems([]);
  };

  const downloadOne = (item: Item) => {
    if (!item.result) return;
    const a = document.createElement("a");
    a.href = item.result.url;
    a.download = `${stripExt(item.file.name)}.${FORMAT_EXT[format]}`;
    a.click(); converted();
  };

  const downloadZipAll = async () => {
    const ready = items.filter((i) => i.result);
    if (ready.length === 0) return;
    const entries = ready.map((i) => ({
      name: `${stripExt(i.file.name)}.${FORMAT_EXT[format]}`,
      input: i.result!.blob,
    }));
    const blob = await downloadZip(entries).blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `converted-${FORMAT_EXT[format]}.zip`;
    a.click(); converted();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${ready.length} files`);
  };

  const totalOriginal = items.reduce((s, i) => s + i.file.size, 0);
  const totalConverted = items.reduce((s, i) => s + (i.result?.blob.size ?? 0), 0);

  return (
    <>
      <ConverterHeader
        toolPath="/image-converter"
        title="Image Converter"
        badge="Batch • Resize • WebP/PNG/JPG"
        actions={
          items.length > 1 && (
            <button
              onClick={downloadZipAll}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground shadow-md shadow-brand-glow hover:opacity-90 transition-opacity"
            >
              <Package className="size-3.5" />
              Download all (.zip)
            </button>
          )
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {items.length === 0 && (
            <DropZone
              accept="image/*"
              multiple
              hint="One or many images • Processed locally"
              onFiles={handleFiles}
            />
          )}

          {items.length > 0 && (
            <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6 space-y-6">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3 block">
                  Output format
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["image/webp", "image/png", "image/jpeg"] as ImageFormat[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => onFormatChange(f)}
                      className={[
                        "px-4 py-2.5 rounded-lg text-sm font-semibold border transition-all uppercase",
                        format === f
                          ? "bg-brand text-brand-foreground border-brand shadow-md shadow-brand-glow"
                          : "bg-card border-border hover:border-brand",
                      ].join(" ")}
                    >
                      {FORMAT_EXT[f]}
                    </button>
                  ))}
                </div>
              </div>

              {format !== "image/png" && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Quality
                    </label>
                    <span className="text-xs font-mono font-bold text-brand">
                      {Math.round(quality * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.05}
                    value={quality}
                    onChange={(e) => onQualityChange(Number(e.target.value))}
                    className="w-full accent-[var(--brand)]"
                  />
                </div>
              )}

              <div className="pt-4 border-t border-border">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3 block">
                  Resize (optional, preserves aspect ratio)
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    min={0}
                    placeholder="Max W (px)"
                    value={maxW || ""}
                    onChange={(e) => onResizeChange(Number(e.target.value) || 0, maxH)}
                    className="bg-surface-muted px-3 py-2 rounded-lg text-sm font-mono w-32 outline-none"
                  />
                  <span className="text-muted-foreground">×</span>
                  <input
                    type="number"
                    min={0}
                    placeholder="Max H (px)"
                    value={maxH || ""}
                    onChange={(e) => onResizeChange(maxW, Number(e.target.value) || 0)}
                    className="bg-surface-muted px-3 py-2 rounded-lg text-sm font-mono w-32 outline-none"
                  />
                  <button
                    onClick={applyResize}
                    disabled={maxW === 0 && maxH === 0}
                    className="px-3 py-2 text-xs font-semibold rounded-lg bg-brand-soft text-brand hover:opacity-80 transition-opacity disabled:opacity-40"
                  >
                    Apply
                  </button>
                  <button
                    onClick={() => {
                      onResizeChange(0, 0);
                      void reconvertAll(format, quality, 0, 0);
                    }}
                    className="px-3 py-2 text-xs font-semibold rounded-lg hover:bg-surface-muted text-muted-foreground transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}

          {items.length > 0 && (
            <>
              <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                <span>
                  <span className="font-bold text-foreground">{items.length}</span>{" "}
                  file{items.length === 1 ? "" : "s"} ·{" "}
                  {formatBytes(totalOriginal)} →{" "}
                  <span className="font-bold text-brand">{formatBytes(totalConverted)}</span>
                  {totalOriginal > 0 && totalConverted > 0 && (
                    <span className="ml-2">
                      ({Math.round((totalConverted / totalOriginal) * 100)}% of original)
                    </span>
                  )}
                </span>
                <button
                  onClick={clearAll}
                  className="hover:text-foreground transition-colors"
                >
                  Clear all
                </button>
              </div>
              <div className="space-y-3">
                {items.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    format={format}
                    onRemove={() => removeItem(item.id)}
                    onDownload={() => downloadOne(item)}
                  />
                ))}
              </div>
              <div className="mt-2">
                <DropZone
                  accept="image/*"
                  multiple
                  hint="Add more images"
                  onFiles={handleFiles}
                />
              </div>
            </>
          )}

          {items.length === 0 && (
            <EmptyState
              icon={<ImageIcon className="size-5" />}
              title="Drop images to start"
              description="Batch convert to WebP, PNG, or JPG. Resize on the fly, download as a single ZIP."
            />
          )}
        </div>
      </div>
    </>
  );
}

function ItemCard({
  item,
  format,
  onRemove,
  onDownload,
}: {
  item: Item;
  format: ImageFormat;
  onRemove: () => void;
  onDownload: () => void;
}) {
  const savings =
    item.result && item.file.size > 0
      ? Math.round((item.result.blob.size / item.file.size) * 100)
      : null;
  return (
    <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-4">
      <div className="flex items-start gap-4">
        <div className="grid grid-cols-2 gap-2 shrink-0">
          <div className="size-24 rounded-lg overflow-hidden bg-surface-muted grid place-items-center">
            <img
              src={item.originalUrl}
              alt="Original image preview"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="size-24 rounded-lg overflow-hidden bg-surface-muted grid place-items-center border-2 border-brand/30">
            {item.result ? (
              <img
                src={item.result.url}
                alt="Converted image preview"
                className="max-h-full max-w-full object-contain"
              />
            ) : item.busy ? (
              <span className="text-[10px] font-mono text-brand animate-pulse">…</span>
            ) : (
              <span className="text-[10px] font-mono text-destructive">err</span>
            )}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold truncate">{item.file.name}</div>
          <div className="text-[11px] text-muted-foreground mt-0.5 font-mono">
            {item.result ? (
              <>
                {item.result.originalWidth}×{item.result.originalHeight} →{" "}
                {item.result.width}×{item.result.height}
              </>
            ) : (
              <>—</>
            )}
          </div>
          <div className="text-[11px] mt-1">
            {formatBytes(item.file.size)}{" "}
            {item.result && (
              <>
                →{" "}
                <span className="font-bold text-brand">
                  {formatBytes(item.result.blob.size)}
                </span>{" "}
                <span className="text-muted-foreground">({savings}%)</span>
              </>
            )}
          </div>
          {item.error && (
            <div className="text-[11px] text-destructive mt-1">{item.error}</div>
          )}
        </div>
        <div className="flex flex-col gap-1 shrink-0">
          <button
            onClick={onDownload}
            disabled={!item.result}
            aria-label="Download all converted images"
            className="flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md bg-foreground text-background hover:opacity-90 transition-opacity disabled:opacity-40"
          >
            <Download className="size-3.5" />
            .{FORMAT_EXT[format]}
          </button>
          <button
            onClick={onRemove}
            className="flex items-center justify-center p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
            aria-label="Remove"
          >
            <X className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}