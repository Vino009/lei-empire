"use client";

import { useState } from "react";
import { VariantEditor, type VariantDraft } from "@/components/admin/VariantEditor";
import { slugify } from "@/lib/validators";
import type { Category, Product, ProductVariant } from "@/types/database.types";

export function ProductForm({
  categories,
  product,
  variants,
  action,
}: {
  categories: Category[];
  product?: Product;
  variants?: ProductVariant[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [stockStatus, setStockStatus] = useState(product?.stock_status ?? "in_stock");
  const [variantDrafts, setVariantDrafts] = useState<VariantDraft[]>([]);

  function handleNameChange(value: string) {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  async function handleSubmit(formData: FormData) {
    formData.set("variants", JSON.stringify(variantDrafts));
    await action(formData);
  }

  return (
    <form action={handleSubmit} className="w-full space-y-6">
      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="flex-1 space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700">Nom du produit</label>
            <input
              name="name"
              required
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700">Slug (URL)</label>
            <input
              name="slug"
              required
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700">Catégorie</label>
            <select
              name="category_id"
              required
              defaultValue={product?.category_id ?? ""}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            >
              <option value="" disabled>
                Sélectionnez une catégorie
              </option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700">Description</label>
            <textarea
              name="description"
              required
              defaultValue={product?.description ?? ""}
              rows={4}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700">Prix de base (FCFA)</label>
            <input
              name="base_price"
              type="number"
              min="0"
              required
              defaultValue={product?.base_price ?? ""}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700">Statut du stock</label>
            <select
              name="stock_status"
              value={stockStatus}
              onChange={(e) => setStockStatus(e.target.value as typeof stockStatus)}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            >
              <option value="in_stock">En stock</option>
              <option value="out_of_stock">Rupture de stock</option>
              <option value="coming_soon">Bientôt disponible</option>
            </select>
          </div>

          {stockStatus === "coming_soon" && (
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Date d&apos;arrivage prévue
              </label>
              <input
                name="restock_date"
                type="date"
                required
                defaultValue={product?.restock_date ?? ""}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              />
            </div>
          )}

          <div className="flex flex-col gap-2 rounded-lg border border-neutral-200 p-3">
            <label className="flex items-center gap-2 text-sm text-neutral-700">
              <input
                type="checkbox"
                name="is_customizable"
                defaultChecked={product?.is_customizable ?? false}
                className="rounded border-neutral-300"
              />
              Personnalisable (logo client)
            </label>
            <label className="flex items-center gap-2 text-sm text-neutral-700">
              <input
                type="checkbox"
                name="is_published"
                defaultChecked={product?.is_published ?? true}
                className="rounded border-neutral-300"
              />
              Publié (visible sur le site)
            </label>
          </div>
        </div>
      </div>

      <VariantEditor initialVariants={variants} onChange={setVariantDrafts} />

      <button
        type="submit"
        className="rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90"
      >
        {product ? "Enregistrer les modifications" : "Créer le produit"}
      </button>
    </form>
  );
}
