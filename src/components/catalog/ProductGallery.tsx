"use client";

import { useState } from "react";
import { getProductImageUrl } from "@/lib/storage";
import { cn } from "@/lib/cn";
import type { ProductImage } from "@/types/database.types";

export function ProductGallery({ images, productName }: { images: ProductImage[]; productName: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-2xl bg-neutral-100">
        {active ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getProductImageUrl(active.storage_path)}
            alt={productName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-neutral-400">Pas de photo</div>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "h-16 w-16 overflow-hidden rounded-lg border-2",
                index === activeIndex ? "border-neutral-900" : "border-transparent"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={getProductImageUrl(image.storage_path)} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
