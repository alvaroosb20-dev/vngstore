"use client";

/**
 * Prepara cada foto en el navegador antes de subirla:
 *  - la endereza según la orientación del móvil (EXIF),
 *  - quita las franjas negras de las capturas de pantalla,
 *  - la reduce a un máximo de 2000 px y la guarda en JPEG de buena calidad.
 * Así todas las fotos llegan limpias, ligeras y se ven enteras en la tienda.
 */
export async function optimize(file: File): Promise<Blob> {
  try {
    // Los navegadores actuales ya aplican la orientación EXIF del móvil al decodificar
    const bitmap = await createImageBitmap(file);
    const crop = findContentBox(bitmap);
    const scale = Math.min(1, 2000 / Math.max(crop.w, crop.h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(crop.w * scale);
    canvas.height = Math.round(crop.h * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, crop.x, crop.y, crop.w, crop.h, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.88));
    return blob ?? file;
  } catch {
    return file;
  }
}

/** Zona útil de la foto: descarta filas/columnas de los bordes casi negras y uniformes (franjas de capturas). */
export function findContentBox(img: ImageBitmap) {
  const full = { x: 0, y: 0, w: img.width, h: img.height };
  const S = 400; // se analiza una copia pequeña: rápido incluso en el móvil
  const k = Math.min(1, S / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * k));
  const h = Math.max(1, Math.round(img.height * k));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return full;
  ctx.drawImage(img, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;
  const lum = (i: number) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
  const darkRow = (y: number) => {
    let max = 0;
    for (let x = 0; x < w; x++) max = Math.max(max, lum((y * w + x) * 4));
    return max < 28;
  };
  const darkCol = (x: number) => {
    let max = 0;
    for (let y = 0; y < h; y++) max = Math.max(max, lum((y * w + x) * 4));
    return max < 28;
  };
  let top = 0, bottom = h - 1, left = 0, right = w - 1;
  while (top < bottom && darkRow(top)) top++;
  while (bottom > top && darkRow(bottom)) bottom--;
  while (left < right && darkCol(left)) left++;
  while (right > left && darkCol(right)) right--;
  // Si casi toda la foto es oscura (foto nocturna, fondo negro), no se recorta nada
  if ((bottom - top + 1) * (right - left + 1) < w * h * 0.35) return full;
  const inv = 1 / k;
  const x = Math.floor(left * inv), y = Math.floor(top * inv);
  return { x, y, w: Math.min(img.width - x, Math.ceil((right - left + 1) * inv)), h: Math.min(img.height - y, Math.ceil((bottom - top + 1) * inv)) };
}
