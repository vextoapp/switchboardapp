import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Upload, Download, X } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { imagesToPdf, pdfToImages, type PageSize } from "../lib/converters/image-to-pdf";
import { addRecent } from "../lib/recents";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/image-to-pdf")({
  head: () => ({
    meta: [
      { title: "Image ↔ PDF Converter: JPG/PNG to PDF, Offline" },
      { name: "description", content: "Combine JPG, PNG images into a PDF, or extract PDF pages as PNG images. Local in your browser." },
      { property: "og:title", content: "Image ↔ PDF | Switchboard" },
      { property: "og:description", content: "JPG/PNG → PDF, and PDF → PNG pages." },
      { property: "og:url", content: "https://switchboard.vexto.app/image-to-pdf" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/image-to-pdf" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Image ↔ PDF Converter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const imgRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<File[]>([]);
  const [pageSize, setPageSize] = useState<PageSize>("A4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [margin, setMargin] = useState(24);
  const [busy, setBusy] = useState(false);

  const addImages = (files: FileList | null) => {
    if (!files) return;
    setImages((cur) => [...cur, ...Array.from(files)]);
  };

  const makePdf = async () => {
    if (images.length === 0) return;
    setBusy(true);
    try {
      const bytes = await imagesToPdf(images, { pageSize, orientation, marginPt: margin });
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "images.pdf"; a.click(); converted();
      URL.revokeObjectURL(a.href);
      addRecent({ name: `${images.length} images → PDF`, size: images.reduce((s, f) => s + f.size, 0), tool: "/image-to-pdf" });
      toast.success("PDF generated");
    } catch (e) { toast.error(e instanceof Error ? e.message : "PDF failed"); }
    finally { setBusy(false); }
  };

  const splitPdf = async (file: File) => {
    setBusy(true);
    try {
      const blobs = await pdfToImages(file);
      for (let i = 0; i < blobs.length; i++) {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blobs[i]); a.download = `page-${i + 1}.png`; a.click(); converted();
        URL.revokeObjectURL(a.href);
      }
      addRecent({ name: file.name, size: file.size, tool: "/image-to-pdf" });
      toast.success(`Extracted ${blobs.length} pages`);
    } catch (e) { toast.error(e instanceof Error ? e.message : "PDF read failed"); }
    finally { setBusy(false); }
  };

  return (
    <>
      <ConverterHeader
        toolPath="/image-to-pdf"
        title="Image ↔ PDF"
        actions={
          <div className="flex items-center gap-2">
            <button onClick={() => pdfRef.current?.click()} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted">
              <Upload className="size-3.5" /> PDF → Images
            </button>
            <input ref={pdfRef} type="file" aria-label="Choose a PDF file to split" accept="application/pdf" className="hidden" onChange={(e) => e.target.files?.[0] && splitPdf(e.target.files[0])} />
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <select aria-label="Page size" value={pageSize} onChange={(e) => setPageSize(e.target.value as PageSize)} className="px-2 py-1 bg-transparent border border-border rounded-md outline-none focus:border-brand">
                <option value="A4">A4</option><option value="Letter">Letter</option><option value="Fit">Fit to image</option>
              </select>
              {pageSize !== "Fit" && (
                <select aria-label="Orientation" value={orientation} onChange={(e) => setOrientation(e.target.value as "portrait")} className="px-2 py-1 bg-transparent border border-border rounded-md outline-none focus:border-brand">
                  <option value="portrait">Portrait</option><option value="landscape">Landscape</option>
                </select>
              )}
              <label className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Margin (pt)</span>
                <input aria-label="Margin in points" type="number" min={0} max={144} value={margin} onChange={(e) => setMargin(Number(e.target.value))} className="w-16 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
              </label>
              <button onClick={() => imgRef.current?.click()} className="ml-auto flex items-center gap-2 px-3 py-1.5 font-semibold rounded-md hover:bg-surface-muted">
                <Upload className="size-3.5" /> Add images
              </button>
              <input ref={imgRef} type="file" aria-label="Choose image files" accept="image/png,image/jpeg" multiple className="hidden" onChange={(e) => addImages(e.target.files)} />
              <button onClick={makePdf} disabled={!images.length || busy} className="flex items-center gap-2 px-3 py-1.5 font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90 disabled:opacity-40">
                <Download className="size-3.5" /> {busy ? "Working…" : "Generate PDF"}
              </button>
            </div>
          </div>

          {images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {images.map((f, i) => (
                <div key={i} className="relative bg-card/60 border border-border rounded-xl p-2">
                  <img src={URL.createObjectURL(f)} alt={`Selected image ${i + 1}`} className="w-full aspect-square object-cover rounded" />
                  <button aria-label="Remove image" onClick={() => setImages((c) => c.filter((_, j) => j !== i))} className="absolute top-1 right-1 size-6 grid place-items-center rounded-full bg-background/80 hover:bg-destructive hover:text-destructive-foreground">
                    <X className="size-3" />
                  </button>
                  <div className="mt-1 text-[10px] font-mono text-muted-foreground truncate">{f.name}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card/60 border border-border rounded-2xl p-12 text-center text-sm text-muted-foreground">
              Add JPG/PNG images to combine into a PDF, or use the PDF → Images button above.
            </div>
          )}
        </div>
      </div>
    </>
  );
}