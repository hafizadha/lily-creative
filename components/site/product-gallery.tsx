"use client";

import Image from "next/image";
import { useState } from "react";
import { cn, isSvg } from "@/lib/utils";
import type { ProductImage } from "@/lib/types";

type Props = {
  images: ProductImage[];
  title: string;
};

export function ProductGallery({ images, title }: Props) {
  const [active, setActive] = useState(0);
  const current = images[active];

  if (!current) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-tl-[2rem] rounded-tr-[2rem] rounded-b-lg border border-line bg-cream-deep text-sm text-ink-soft">
        {title}
      </div>
    );
  }

  return (
    <div>
      <div className="batik-frame relative aspect-[4/5] overflow-hidden rounded-tl-[2rem] rounded-tr-[2rem] rounded-b-lg bg-cream-deep">
        <Image
          key={current.url}
          src={current.url}
          alt={current.alt || title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          unoptimized={isSvg(current.url)}
          className="animate-fade-in object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1 no-scrollbar">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "relative h-20 w-16 shrink-0 overflow-hidden rounded-md border transition-all duration-300 hover:-translate-y-0.5",
                active === index
                  ? "border-gold ring-1 ring-gold/40"
                  : "border-line opacity-70 hover:opacity-100",
              )}
              aria-label={`${title} ${index + 1}`}
              aria-pressed={active === index}
            >
              <Image
                src={image.url}
                alt={image.alt || `${title} ${index + 1}`}
                fill
                sizes="80px"
                unoptimized={isSvg(image.url)}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
