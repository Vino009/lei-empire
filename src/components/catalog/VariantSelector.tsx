"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/format";
import { StockBadge } from "@/components/catalog/StockBadge";
import type { Product, ProductVariant } from "@/types/database.types";

export function VariantSelector({ product, variants }: { product: Product; variants: ProductVariant[] }) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState(variants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const selected = useMemo(
    () => variants.find((v) => v.id === variantId) ?? null,
    [variants, variantId]
  );

  const price = selected?.price ?? product.base_price ?? 0;
  const stockStatus = selected?.stock_status ?? product.stock_status;
  const isAvailable = stockStatus !== "out_of_stock";

  function handleAddToCart() {
    addItem({
      productId: product.id,
      variantId: selected?.id ?? null,
      name: product.name,
      size: selected?.size ?? null,
      color: selected?.color ?? null,
      price,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-2xl font-semibold text-neutral-900">{formatPrice(price)}</span>
        <StockBadge status={stockStatus} restockDate={product.restock_date} />
      </div>

      {variants.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-neutral-700">Variante</label>
          <select
            value={variantId}
            onChange={(e) => setVariantId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          >
            {variants.map((v) => (
              <option key={v.id} value={v.id} disabled={v.stock_status === "out_of_stock"}>
                {[v.size, v.color].filter(Boolean).join(" · ") || "Standard"}
                {v.stock_status === "out_of_stock" ? " (rupture)" : ""}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-neutral-700">Quantité</label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="mt-1 w-24 rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <button
        onClick={handleAddToCart}
        disabled={!isAvailable}
        className="w-full rounded-lg bg-brand-orange px-5 py-3 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90 disabled:opacity-50"
      >
        {!isAvailable ? "Rupture de stock" : added ? "Ajouté au panier ✓" : "Ajouter au panier"}
      </button>
    </div>
  );
}
