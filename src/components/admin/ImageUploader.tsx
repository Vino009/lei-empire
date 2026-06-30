"use client";

import { useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { uploadProductImages, deleteProductImage } from "@/lib/actions/products";
import { getProductImageUrl } from "@/lib/storage";
import type { ProductImage } from "@/types/database.types";

export function ImageUploader({ productId, images }: { productId: string; images: ProductImage[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [localImages, setLocalImages] = useState(images);
  const [uploading, setUploading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setUploading(true);
    try {
      const inserted = await uploadProductImages(productId, formData);
      setLocalImages((prev) => [...prev, ...(inserted as ProductImage[])]);
      formRef.current?.reset();
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(image: ProductImage) {
    setLocalImages((prev) => prev.filter((img) => img.id !== image.id));
    await deleteProductImage(image.id, image.storage_path, productId);
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-neutral-700">Photos du produit</label>

      <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
        {localImages.map((image) => (
          <div key={image.id} className="group relative aspect-square overflow-hidden rounded-lg border border-neutral-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getProductImageUrl(image.storage_path)} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => handleDelete(image)}
              className="absolute right-1 top-1 rounded-full bg-white/90 p-1.5 text-red-600 opacity-0 transition-opacity group-hover:opacity-100"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <form ref={formRef} action={handleSubmit} className="flex items-center gap-3">
        <input
          type="file"
          name="images"
          accept="image/*"
          multiple
          className="text-sm text-neutral-600"
        />
        <button
          type="submit"
          disabled={uploading}
          className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 disabled:opacity-50"
        >
          {uploading ? "Envoi..." : "Ajouter"}
        </button>
      </form>
    </div>
  );
}
