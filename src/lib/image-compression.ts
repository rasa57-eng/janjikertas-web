export interface CompressImageOptions {
  /** Dimensi terpanjang maksimum (px). Default: 1400px (ideal untuk undangan mobile & desktop) */
  maxDimension?: number;
  /** Target ukuran hasil kompresi (bytes). Default: 250 KB */
  targetMaxBytes?: number;
  /** Batas keras ukuran hasil kompresi (bytes). Default: 2 MB (sesuai constraint DB media_assets) */
  hardMaxBytes?: number;
  /** Batas ukuran file mentah sebelum kompresi (bytes). Default: 10 MB */
  maxInputBytes?: number;
  /** Kualitas awal encoding (0..1). Default: 0.82 */
  initialQuality?: number;
  /** Kualitas minimum agar gambar tetap tajam (0..1). Default: 0.45 */
  minQuality?: number;
  /** Format keluaran utama. Default: 'image/webp' */
  preferredMime?: 'image/webp' | 'image/jpeg';
}

export interface CompressedImageResult {
  /** Blob siap di-upload ke Supabase Storage / Cloudflare R2 */
  blob: Blob;
  /** File dengan ekstensi .webp/.jpg siap dikirim via FormData / SDK Storage */
  file: File;
  /** Data URL untuk preview instan di browser (atau state demo) */
  dataUrl: string;
  mimeType: 'image/webp' | 'image/jpeg';
  originalSizeBytes: number;
  compressedSizeBytes: number;
  savedPercent: number;
  width: number;
  height: number;
  qualityUsed: number;
}

const ALLOWED_INPUT_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function loadImageElement(file: File): Promise<{
  source: CanvasImageSource;
  width: number;
  height: number;
  cleanup: () => void;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth,
        height: img.naturalHeight,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Gagal membaca file gambar. Pastikan file tidak rusak.'));
    };
    img.src = objectUrl;
  });
}

async function decodeImage(file: File) {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
      return {
        source: bitmap as CanvasImageSource,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close(),
      };
    } catch {
      // Fallback ke HTMLImageElement bila browser menolak opsi orientasi
    }
  }
  return loadImageElement(file);
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/webp' | 'image/jpeg',
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Gagal mengubah gambar ke Data URL.'));
      }
    };
    reader.onerror = () => reject(new Error('Gagal membaca hasil kompresi.'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Algoritma kompresi gambar sisi klien (browser):
 * 1. Validasi format (JPG/PNG/WebP) & batas file mentah (default 10 MB)
 * 2. Resize proporsional ke maxDimension (tanpa memperbesar gambar kecil)
 * 3. Encode ke WebP (fallback JPEG jika browser tidak mendukung WebP)
 * 4. Turunkan kualitas secara bertahap hingga ukuran <= targetMaxBytes
 * 5. Kembalikan Blob + File siap simpan ke Storage/Database & Data URL untuk preview
 */
export async function compressImageForUpload(
  file: File,
  options: CompressImageOptions = {}
): Promise<CompressedImageResult> {
  const {
    maxDimension = 1400,
    targetMaxBytes = 250 * 1024, // 250 KB target ideal
    hardMaxBytes = 2 * 1024 * 1024, // 2 MB batas keras sesuai skema DB
    maxInputBytes = 10 * 1024 * 1024, // 10 MB file mentah dari kamera HP
    initialQuality = 0.82,
    minQuality = 0.45,
    preferredMime = 'image/webp',
  } = options;

  if (!ALLOWED_INPUT_TYPES.has(file.type)) {
    throw new Error('Format file harus JPG, PNG, atau WebP.');
  }

  if (file.size > maxInputBytes) {
    throw new Error(
      `Ukuran file mentah terlalu besar (${formatBytes(file.size)}). Maksimal ${formatBytes(maxInputBytes)}.`
    );
  }

  const decoded = await decodeImage(file);
  let width = decoded.width;
  let height = decoded.height;

  try {
    // Resize proporsional hanya jika melebihi maxDimension
    if (width > maxDimension || height > maxDimension) {
      const scale = Math.min(maxDimension / width, maxDimension / height);
      width = Math.max(1, Math.round(width * scale));
      height = Math.max(1, Math.round(height * scale));
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser tidak mendukung Canvas 2D untuk kompresi gambar.');
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(decoded.source, 0, 0, width, height);

    // Uji dukungan encoding WebP pada browser
    let mimeType: 'image/webp' | 'image/jpeg' = preferredMime;
    let bestBlob = await canvasToBlob(canvas, mimeType, initialQuality);
    if (!bestBlob || bestBlob.type !== mimeType) {
      mimeType = 'image/jpeg';
      bestBlob = await canvasToBlob(canvas, mimeType, initialQuality);
    }

    if (!bestBlob) {
      throw new Error('Gagal mengompresi gambar di browser.');
    }

    // Iterative quality stepping sampai mencapai targetMaxBytes atau minQuality
    let quality = initialQuality;
    while (bestBlob.size > targetMaxBytes && quality > minQuality) {
      quality = Math.max(minQuality, Number((quality - 0.08).toFixed(2)));
      const candidate = await canvasToBlob(canvas, mimeType, quality);
      if (candidate && candidate.size < bestBlob.size) {
        bestBlob = candidate;
      } else {
        break;
      }
    }

    // Jika masih di atas batas keras 2 MB, turunkan dimensi sekali lagi (70%)
    if (bestBlob.size > hardMaxBytes) {
      const downW = Math.max(1, Math.round(width * 0.7));
      const downH = Math.max(1, Math.round(height * 0.7));
      canvas.width = downW;
      canvas.height = downH;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(decoded.source, 0, 0, downW, downH);
      const smaller = await canvasToBlob(canvas, mimeType, minQuality);
      if (smaller) {
        bestBlob = smaller;
        width = downW;
        height = downH;
        quality = minQuality;
      }
    }

    if (bestBlob.size > hardMaxBytes) {
      throw new Error(
        `Hasil kompresi (${formatBytes(bestBlob.size)}) masih melebihi batas ${formatBytes(hardMaxBytes)}.`
      );
    }

    const ext = mimeType === 'image/webp' ? 'webp' : 'jpg';
    const baseName = file.name.replace(/\.[^.]+$/, '') || 'media';
    const compressedFile = new File([bestBlob], `${baseName}.${ext}`, {
      type: mimeType,
      lastModified: Date.now(),
    });
    const dataUrl = await blobToDataUrl(bestBlob);
    const savedPercent = Math.max(
      0,
      Math.round((1 - bestBlob.size / Math.max(1, file.size)) * 100)
    );

    return {
      blob: bestBlob,
      file: compressedFile,
      dataUrl,
      mimeType,
      originalSizeBytes: file.size,
      compressedSizeBytes: bestBlob.size,
      savedPercent,
      width,
      height,
      qualityUsed: quality,
    };
  } finally {
    decoded.cleanup();
  }
}
