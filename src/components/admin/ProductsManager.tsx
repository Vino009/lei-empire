"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Package } from "lucide-react";
import { cn } from "@/lib/cn";
import { ProductFormModal, type ProductWithRelations } from "@/components/admin/ProductFormModal";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { deleteProduct } from "@/lib/actions/products";
import { formatPrice } from "@/lib/format";
import { STOCK_STATUS_LABEL, STOCK_STATUS_CLASSES } from "@/lib/stock";
import type { Category, StockStatus } from "@/types/database.types";

type ProductRow = ProductWithRelations & { category: { name: string } | null };

export function ProductsManager({
  products,
  categories,
}: {
  products: ProductRow[];
  categories: Category[];
}) {
  const router = useRouter();
  const [modalKey, setModalKey] = useState(0);
  const [editing, setEditing] = useState<ProductRow | "new" | null>(null);
  const [deleting, setDeleting] = useState<ProductWithRelations | null>(null);

  function openCreate() {
    setModalKey((k) => k + 1);
    setEditing("new");
  }

  function openEdit(product: ProductRow) {
    setModalKey((k) => k + 1);
    setEditing(product);
  }

  function handleSaved() {
    router.refresh();
  }

  function handleRequestDelete(product: ProductWithRelations) {
    setEditing(null);
    setDeleting(product);
  }

  async function handleDelete() {
    if (!deleting?.id) return;
    await deleteProduct(deleting.id);
    router.refresh();
    setDeleting(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-neutral-900">Produits</h1>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90"
        >
          <Plus size={16} /> Nouveau produit
        </button>
      </div>

      <div className="mt-6 grid gap-3">
        {products.map((product, i) => (
          <button
            key={product.id}
            onClick={() => openEdit(product)}
            style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
            className="animate-fade-in-up flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                  STOCK_STATUS_CLASSES[product.stock_status as StockStatus]
                )}
              >
                <Package size={16} />
              </div>
              <div>
                <div className="font-medium text-neutral-900">{product.name}</div>
                <div className="text-sm text-neutral-500">
                  {product.category?.name ?? "Sans catégorie"} · {formatPrice(product.base_price)}
                  {!product.is_published && " · brouillon"}
                </div>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${STOCK_STATUS_CLASSES[product.stock_status as StockStatus]}`}
            >
              {STOCK_STATUS_LABEL[product.stock_status as StockStatus]}
            </span>
          </button>
        ))}
        {products.length === 0 && (
          <p className="text-sm text-neutral-400">Aucun produit pour le moment.</p>
        )}
      </div>

      <ProductFormModal
        key={modalKey}
        open={editing !== null}
        onClose={() => setEditing(null)}
        categories={categories}
        product={editing && editing !== "new" ? editing : undefined}
        onSaved={handleSaved}
        onRequestDelete={handleRequestDelete}
      />

      <ConfirmModal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Supprimer le produit"
        message="Supprimer définitivement ce produit et ses photos ?"
        confirmLabel="Supprimer"
        danger
      />
    </div>
  );
}
