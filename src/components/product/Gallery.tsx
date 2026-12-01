"use client";

import { FramedImage } from "./FramedImage";
import { useEffect, useState } from "react";
import type { ProductImage } from "@/lib/types";
import { imagesForColor, useProductColor } from "./ColorContext";

export function Gallery({ images: allImages, name }: { images: ProductImage[]; name: string }) {
  const ctx = useProductColor();
  const color = ctx?.color ?? null;
  const images = imagesForColor(allImages, color);
  const [active, setActive] = useState(0);
  // Al cambiar de color, vuelve a la primera foto de ese color.
  useEffect(() => setActive(0), [color]);
  if (images.length === 0) {
    return <div className="flex aspect-[4/5] items-center justify-center rounded-3xl bg-cream-200 font-serif text-5xl text-espresso-300">VNG</div>;
  }
  const current = images[Math.min(active, images.length - 1)];
  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto md:flex-col md:overflow-visible">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActive(i)}
              className={`relative h-[84px] w-[68px] shrink-0 overflow-hidden rounded-xl bg-cream-200 transition ${i === active ? "ring-2 ring-espresso" : "opacity-60 hover:opacity-100"}`}
              aria-label={`Ver imagen ${i + 1}`}
            >
              <FramedImage src={img.url} alt="" sizes="72px" fit={img.fit} />
            </button>
          ))}
        </div>
      )}
      <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl bg-cream-200">
        <FramedImage key={current.id} src={current.url} alt={current.alt || name} fit={current.fit} priority quality={85} sizes="(min-width:1024px) 50vw, 100vw" className="animate-fade-in" />
      </div>
    </div>
  );
}
