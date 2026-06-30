"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { ProductForm } from "@/components/admin/ProductForm";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { createProduct, updateProduct } from "@/lib/actions/products";
import type { Category, Product, ProductImage, ProductVariant } from "@/types/database.types";

export type ProductWithRelations = Product & {
  images?: ProductImage[];
  variants?: ProductVariant[];
};

export function ProductFormModal({
  open,
  onClose,
  categories,
  product,
  onSaved,
  onRequestDelete,
}: {
  open: boolean;
  onClose: () => void;
  categories: Category[];
  product?: ProductWithRelations;
  onSaved: () => void;
  onRequestDelete: (product: ProductWithRelations) => void;
}) {
  const [currentProduct, setCurrentProduct] = useState<ProductWithRelations | undefined>(product);
  const [error, setError] = useState("");

  async function handleAction(formData: FormData) {
    setError("");
    try {
      if (currentProduct?.id) {
        await updateProduct(currentProduct.id, formData);
        onSaved();
      } else {
        const result = await createProduct(formData);
        setCurrentProduct({ id: result.id, images: [], variants: [] } as unknown as ProductWithRelations);
        onSaved();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={currentProduct?.id ? "Modifier le produit" : "Nouveau produit"}
      maxWidthClassName="max-w-4xl"
    >
      <ProductForm
        categories={categories}
        product={currentProduct}
        variants={currentProduct?.variants}
        action={handleAction}
      />

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {!currentProduct?.id && (
        <p className="mt-3 text-sm text-neutral-400">
          Vous pourrez ajouter des photos juste après la création.
        </p>
      )}

      {currentProduct?.id && (
        <div className="mt-6 border-t border-neutral-200 pt-6">
          <ImageUploader productId={currentProduct.id} images={currentProduct.images ?? []} />
        </div>
      )}

      {currentProduct?.id && (
        <div className="mt-6 flex justify-end border-t border-neutral-200 pt-6">
          <button
            type="button"
            onClick={() => onRequestDelete(currentProduct)}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Supprimer le produit
          </button>
        </div>
      )}
    </Modal>
  );
}
