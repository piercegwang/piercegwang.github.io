import { photoDimensions, photoFallback, photoSrcSet } from "../lib/photos";

interface PhotoProps {
  /** File name without extension, e.g. "DSC09879_bw_landscape". */
  name: string;
  alt: string;
  /** Media-query sizes hint for the browser's choice of file. */
  sizes?: string;
  /** CSS object-position for cropping, e.g. "50% 30%". */
  position?: string;
  priority?: boolean;
  className?: string;
}

/** Responsive photo: WebP with JPEG fallback, sized from the generated manifest. */
export default function Photo({
  name,
  alt,
  sizes = "100vw",
  position = "50% 50%",
  priority = false,
  className = "",
}: PhotoProps) {
  const { width, height } = photoDimensions(name);
  return (
    <picture>
      <source type="image/webp" srcSet={photoSrcSet(name, "webp")} sizes={sizes} />
      <img
        src={photoFallback(name)}
        srcSet={photoSrcSet(name, "jpg")}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover ${className}`}
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
