export interface CompressedImageResult {
  dataUrl: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  sizeBytes: number;
  width: number;
  height: number;
}

const MAX_BYTES = 660 * 1024; // Strictly under 700 KB (including base64 overhead)

function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return dataUrl.length;
  const base64 = dataUrl.slice(commaIdx + 1);
  return Math.ceil((base64.length * 3) / 4);
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Failed to decode image file.'));
    };
    img.src = objectUrl;
  });
}

export async function compressImageForFirestore(file: File): Promise<CompressedImageResult> {
  const img = await loadImageFromFile(file);
  const srcWidth = img.naturalWidth || img.width;
  const srcHeight = img.naturalHeight || img.height;

  const dimensionCaps = [1200, 960, 760, 600];
  const qualities = [0.84, 0.72, 0.6, 0.48, 0.36];
  const preferredMime: 'image/webp' | 'image/jpeg' = 'image/webp';

  for (const maxDim of dimensionCaps) {
    const scale = Math.min(1, maxDim / Math.max(srcWidth, srcHeight));
    const targetWidth = Math.max(1, Math.round(srcWidth * scale));
    const targetHeight = Math.max(1, Math.round(srcHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable.');
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    for (const mime of [preferredMime, 'image/jpeg'] as const) {
      for (const quality of qualities) {
        const dataUrl = canvas.toDataURL(mime, quality);
        if (!dataUrl.startsWith(`data:${mime};base64,`)) {
          continue;
        }
        const byteSize = estimateDataUrlBytes(dataUrl);
        if (byteSize <= MAX_BYTES && dataUrl.length <= 700000) {
          return {
            dataUrl,
            mimeType: mime,
            sizeBytes: byteSize,
            width: targetWidth,
            height: targetHeight,
          };
        }
      }
    }
  }

  throw new Error('Image exceeds 700 KB limit even after compression.');
}
