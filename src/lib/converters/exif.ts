export interface ExifSummary {
  raw: Record<string, unknown>;
  gps: { lat: number; lon: number } | null;
  camera: { make?: string; model?: string; lens?: string } | null;
  taken: string | null;
}

export async function readExif(file: File): Promise<ExifSummary> {
  const exifr = (await import("exifr")).default;
  const data = (await exifr.parse(file, { gps: true })) as Record<string, unknown> | undefined;
  if (!data) return { raw: {}, gps: null, camera: null, taken: null };
  const lat = data.latitude as number | undefined;
  const lon = data.longitude as number | undefined;
  const dt = data.DateTimeOriginal ?? data.CreateDate ?? null;
  return {
    raw: data,
    gps: lat !== undefined && lon !== undefined ? { lat, lon } : null,
    camera: data.Make || data.Model
      ? { make: data.Make as string, model: data.Model as string, lens: data.LensModel as string }
      : null,
    taken: dt ? new Date(dt as string).toISOString() : null,
  };
}

/**
 * Strip all EXIF metadata from a JPEG by re-encoding through a canvas.
 * Returns a new Blob with the same visual content but no metadata.
 */
export async function stripMetadata(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("Failed to load image"));
      i.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    canvas.getContext("2d")!.drawImage(img, 0, 0);
    const isPng = file.type === "image/png";
    return await new Promise<Blob>((res) =>
      canvas.toBlob((b) => res(b!), isPng ? "image/png" : "image/jpeg", isPng ? undefined : 0.95),
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}