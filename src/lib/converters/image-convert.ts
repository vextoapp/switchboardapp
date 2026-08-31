export type ImageFormat = "image/webp" | "image/png" | "image/jpeg";

export interface ImageConvertOptions {
  format: ImageFormat;
  quality: number;
  maxWidth?: number;
  maxHeight?: number;
}

export interface ImageConvertResult {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
}

export async function convertImage(
  file: File,
  options: ImageConvertOptions,
): Promise<ImageConvertResult> {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const originalWidth = bitmap.width;
  const originalHeight = bitmap.height;

  let targetWidth = bitmap.width;
  let targetHeight = bitmap.height;
  const { maxWidth, maxHeight } = options;
  if ((maxWidth && targetWidth > maxWidth) || (maxHeight && targetHeight > maxHeight)) {
    const scaleW = maxWidth ? maxWidth / targetWidth : 1;
    const scaleH = maxHeight ? maxHeight / targetHeight : 1;
    const scale = Math.min(scaleW, scaleH, 1);
    targetWidth = Math.max(1, Math.round(targetWidth * scale));
    targetHeight = Math.max(1, Math.round(targetHeight * scale));
  }

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D not available");

  if (options.format === "image/jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close?.();

  const blob: Blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Conversion failed"))),
      options.format,
      options.quality,
    );
  });

  return {
    blob,
    url: URL.createObjectURL(blob),
    width: canvas.width,
    height: canvas.height,
    originalWidth,
    originalHeight,
  };
}

export const FORMAT_EXT: Record<ImageFormat, string> = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
};