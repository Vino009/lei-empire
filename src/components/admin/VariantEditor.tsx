"use client";

import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import type { ProductVariant, StockStatus } from "@/types/database.types";

export interface VariantDraft {
  size: string;
  color: string;
  price: string;
  stock_quantity: string;
  stock_status: StockStatus;
  sku: string;
}

function toDraft(v?: Partial<ProductVariant>): VariantDraft {
  return {
    size: v?.size ?? "",
    color: v?.color ?? "",
    price: v?.price != null ? String(v.price) : "",
    stock_quantity: v?.stock_quantity != null ? String(v.stock_quantity) : "0",
    stock_status: v?.stock_status ?? "in_stock",
    sku: v?.sku ?? "",
  };
}

export function VariantEditor({
  initialVariants,
  onChange,
}: {
  initialVariants?: ProductVariant[];
  onChange: (variants: VariantDraft[]) => void;
}) {
  const [variants, setVariants] = useState<VariantDraft[]>(
    initialVariants && initialVariants.length > 0 ? initialVariants.map(toDraft) : []
  );

  function update(index: number, patch: Partial<VariantDraft>) {
    const next = variants.map((v, i) => (i === index ? { ...v, ...patch } : v));
    setVariants(next);
    onChange(next);
  }

  function addRow() {
    const next = [...variants, toDraft()];
    setVariants(next);
    onChange(next);
  }

  function removeRow(index: number) {
    const next = variants.filter((_, i) => i !== index);
    setVariants(next);
    onChange(next);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-neutral-700">
          Variantes (taille / couleur)
        </label>
        <button
          type="button"
          onClick={addRow}
          className="flex items-center gap-1 rounded-lg border border-neutral-300 px-2 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
        >
          <Plus size={14} /> Ajouter une variante
        </button>
      </div>

      {variants.length === 0 && (
        <p className="text-sm text-neutral-400">
          Aucune variante : le produit utilisera le prix de base.
        </p>
      )}

      {variants.map((variant, index) => (
        <div
          key={index}
          className="grid grid-cols-2 gap-2 rounded-lg border border-neutral-200 p-3 md:grid-cols-6"
        >
          <input
            placeholder="Taille"
            value={variant.size}
            onChange={(e) => update(index, { size: e.target.value })}
            className="rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
          />
          <input
            placeholder="Couleur"
            value={variant.color}
            onChange={(e) => update(index, { color: e.target.value })}
            className="rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
          />
          <input
            placeholder="Prix (FCFA)"
            type="number"
            min="0"
            value={variant.price}
            onChange={(e) => update(index, { price: e.target.value })}
            className="rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
          />
          <input
            placeholder="Stock"
            type="number"
            min="0"
            value={variant.stock_quantity}
            onChange={(e) => update(index, { stock_quantity: e.target.value })}
            className="rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
          />
          <select
            value={variant.stock_status}
            onChange={(e) => update(index, { stock_status: e.target.value as StockStatus })}
            className="rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
          >
            <option value="in_stock">En stock</option>
            <option value="out_of_stock">Rupture</option>
            <option value="coming_soon">Bientôt</option>
          </select>
          <div className="flex items-center gap-2">
            <input
              placeholder="SKU"
              value={variant.sku}
              onChange={(e) => update(index, { sku: e.target.value })}
              className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
            />
            <button
              type="button"
              onClick={() => removeRow(index)}
              className="shrink-0 rounded-md p-1.5 text-red-500 hover:bg-red-50"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
