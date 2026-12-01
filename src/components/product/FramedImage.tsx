import Image from "next/image";

/**
 * Foto de producto que se ve SIEMPRE entera (sin recortes ni zoom), sea vertical, horizontal o cuadrada.
 * El hueco que quede alrededor se rellena con la misma foto desenfocada en miniatura, así el marco
 * nunca se ve vacío y todas las tarjetas mantienen la misma forma. Va dentro de un contenedor `relative`.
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
      {/* Fondo: la misma imagen, diminuta (casi no pesa) y desenfocada */}
      <Image src={src} alt="" aria-hidden fill sizes="48px" quality={40} className="scale-125 object-cover opacity-70 blur-2xl saturate-[.85]" />
      <Image src={src} alt={alt} fill priority={priority} quality={quality} sizes={sizes} className="object-contain" />
    </div>
  );
}
