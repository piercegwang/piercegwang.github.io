import { photos } from "../data";
import type { PhotoInfo } from "../data";

/** Srcset for one photo in one format, using the sizes made by `npm run images`. */
export function photoSrcSet(name: string, format: "webp" | "jpg"): string {
  return sizesOf(name)
    .map((w) => `/photos/${name}-${w}.${format} ${w}w`)
    .join(", ");
}

/** Fallback src: the middle size, which is a good default on most screens. */
export function photoFallback(name: string): string {
  const sizes = sizesOf(name);
  return `/photos/${name}-${sizes[Math.min(1, sizes.length - 1)]}.jpg`;
}

export function photoDimensions(name: string): PhotoInfo {
  const info = photos[name];
  if (!info) throw new Error(`Unknown photo "${name}". Run npm run images.`);
  return info;
}

function sizesOf(name: string): number[] {
  return photoDimensions(name).widths;
}
