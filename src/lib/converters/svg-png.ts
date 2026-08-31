export async function svgToPng(svgText: string, scale = 2): Promise<Blob> {
  // Parse to get intrinsic width/height
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, "image/svg+xml");
  const svg = doc.documentElement as unknown as SVGSVGElement;
  const vb = svg.getAttribute("viewBox")?.split(/\s+|,/).map(Number);
  const w = Number(svg.getAttribute("width")) || (vb ? vb[2] : 512);
  const h = Number(svg.getAttribute("height")) || (vb ? vb[3] : 512);

  const blob = new Blob([svgText], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("Failed to load SVG"));
      i.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), "image/png"));
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function optimizeSvg(svgText: string): Promise<{ data: string; sizeBefore: number; sizeAfter: number }> {
  const { optimize } = await import("svgo");
  const before = new Blob([svgText]).size;
  const result = optimize(svgText, { multipass: true });
  const after = new Blob([result.data]).size;
  return { data: result.data, sizeBefore: before, sizeAfter: after };
}