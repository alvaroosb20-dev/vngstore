import Image from "next/image";

/**
 * Foto de producto: ocupa todo el recuadro (como antes), centrada.
 * Con fit="contain" se ve entera sobre el fondo liso del recuadro (para tarjetas con texto).
 * Va dentro de un contenedor `relative` con la proporción deseada.
 */
export function FramedImage({
  src,
  alt,
  sizes,
  priority = false,
  quality,
  className = "",
  fit = "cover",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  quality?: number;
  className?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} quality={quality} sizes={sizes} className={fit === "contain" ? "object-contain" : "object-cover"} />
    </div>
  );
}
