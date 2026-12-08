import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Upload, Download, MapPin } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { readExif, stripMetadata, type ExifSummary } from "../lib/converters/exif";
import { addRecent } from "../lib/recents";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/exif")({
  head: () => ({
    meta: [
      { title: "EXIF Viewer & Stripper: Remove GPS Metadata from Photos" },
      { name: "description", content: "View EXIF metadata (camera, GPS, date) from JPG/PNG/HEIC photos, and download a stripped copy. 100% in your browser." },
      { property: "og:title", content: "EXIF Viewer / Stripper | Switchboard" },
      { property: "og:description", content: "Read & remove photo metadata locally. Privacy-first." },
      { property: "og:url", content: "https://switchboard.vexto.app/exif" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/exif" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'EXIF Viewer & Stripper',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const ref = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [exif, setExif] = useState<ExifSummary | null>(null);

  const load = async (f: File) => {
    setFile(f);
    try {
      const e = await readExif(f);
      setExif(e);
      addRecent({ name: f.name, size: f.size, tool: "/exif" });
    } catch (e) { toast.error(e instanceof Error ? e.message : "EXIF read failed"); }
  };

  const strip = async () => {
    if (!file) return;
    try {
      const blob = await stripMetadata(file);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = `stripped-${file.name}`; a.click(); converted();
      URL.revokeObjectURL(a.href);
      toast.success("Downloaded stripped copy");
    } catch (e) { toast.error(e instanceof Error ? e.message : "Strip failed"); }
  };

  return (
    <>
      <ConverterHeader
        toolPath="/exif"
        title="EXIF Viewer & Stripper"
        actions={
          <div className="flex items-center gap-2">
            <button onClick={() => ref.current?.click()} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted">
              <Upload className="size-3.5" /> Load photo
            </button>
            <input ref={ref} type="file" aria-label="Choose an image file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && load(e.target.files[0])} />
            {file && (
              <button onClick={strip} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90">
                <Download className="size-3.5" /> Strip & download
              </button>
            )}
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-4 flex items-center justify-center min-h-[300px]">
            {file ? (
              <img src={URL.createObjectURL(file)} alt="Loaded photo preview" className="max-w-full max-h-[60vh] rounded-lg" />
            ) : (
              <p className="text-sm text-muted-foreground">Load a photo to inspect its EXIF metadata.</p>
            )}
          </div>
          {exif && (
            <div className="space-y-3">
              {exif.gps && (
                <a href={`https://www.openstreetmap.org/?mlat=${exif.gps.lat}&mlon=${exif.gps.lon}#map=15/${exif.gps.lat}/${exif.gps.lon}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-3 bg-destructive/10 border border-destructive/30 rounded-xl text-sm hover:bg-destructive/20 transition-colors">
                  <MapPin className="size-4 text-destructive shrink-0" />
                  <div className="flex-1">
                    <div className="font-bold text-destructive">GPS location embedded</div>
                    <div className="text-xs font-mono">{exif.gps.lat.toFixed(5)}, {exif.gps.lon.toFixed(5)} · view on map</div>
                  </div>
                </a>
              )}
              {exif.camera && (
                <div className="px-4 py-3 bg-card/60 border border-border rounded-xl text-sm">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Camera</div>
                  <div className="font-mono mt-1">{[exif.camera.make, exif.camera.model, exif.camera.lens].filter(Boolean).join(" · ")}</div>
                </div>
              )}
              {exif.taken && (
                <div className="px-4 py-3 bg-card/60 border border-border rounded-xl text-sm">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Taken</div>
                  <div className="font-mono mt-1">{exif.taken}</div>
                </div>
              )}
              <details className="bg-card/60 border border-border rounded-xl">
                <summary className="cursor-pointer px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">All EXIF fields ({Object.keys(exif.raw).length})</summary>
                <pre className="px-4 pb-4 font-mono text-[11px] max-h-[40vh] overflow-auto">{JSON.stringify(exif.raw, null, 2)}</pre>
              </details>
            </div>
          )}
        </div>
      </div>
    </>
  );
}