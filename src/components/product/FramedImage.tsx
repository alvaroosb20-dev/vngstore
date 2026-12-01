import Image from "next/image";

/**
 * Foto de producto: ocupa todo el recuadro (como antes), centrada.
 * Va dentro de un contenedor `relative` con la proporción deseada.
 */
export function FramedImage({
  src,
  alt,
  sizes,
  priority = false,
  quality,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  quality?: number;
  className?: string;
}) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} quality={quality} sizes={sizes} className="object-cover" />
    </div>
  );
}
