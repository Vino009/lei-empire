"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { updateOrder } from "@/lib/actions/orders";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, OrderStatus } from "@/types/database.types";

const STATUS_LABEL: Record<OrderStatus, string> = {
  new: "Nouveau",
  in_discussion: "En discussion",
  confirmed: "Confirmé",
  delivered: "Livré",
  cancelled: "Annulé",
};

const STATUSES: (OrderStatus | "")[] = ["", "new", "in_discussion", "confirmed", "delivered", "cancelled"];

export function OrdersManager({
  orders,
  activeStatus,
}: {
  orders: Order[];
  activeStatus?: string;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setError("");
    try {
      const formData = new FormData(e.currentTarget);
      await updateOrder(selected.id, formData);
      router.refresh();
      setSelected(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Commandes</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={s ? `/admin/commandes?status=${s}` : "/admin/commandes"}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              (activeStatus ?? "") === s
                ? "border-brand-orange bg-brand-orange text-neutral-900"
                : "border-neutral-300 text-neutral-700"
            )}
          >
            {s ? STATUS_LABEL[s] : "Toutes"}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-3">
        {orders.map((order, i) => (
          <button
            key={order.id}
            onClick={() => setSelected(order)}
            style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
            className="animate-fade-in-up flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-orange-700">
                <ShoppingBag size={16} />
              </div>
              <div>
                <div className="font-medium text-neutral-900">
                  {order.customer_name || "Client"} · {order.items.length} article(s)
                </div>
                <div className="text-sm text-neutral-500">
                  {formatPrice(order.total_amount)} · {formatDate(order.created_at)}
                </div>
              </div>
            </div>
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700">
              {STATUS_LABEL[order.status]}
            </span>
          </button>
        ))}
        {orders.length === 0 && <p className="text-sm text-neutral-400">Aucune commande pour le moment.</p>}
      </div>

      <Modal open={selected !== null} onClose={() => setSelected(null)} title={selected?.customer_name || "Commande"}>
        {selected && (
          <div>
            <p className="text-sm text-neutral-500">{formatDate(selected.created_at)}</p>

            <ul className="mt-4 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-neutral-50">
              {selected.items.map((item, index) => (
                <li key={index} className="flex items-center justify-between p-4 text-sm">
                  <div>
                    <div className="font-medium text-neutral-900">{item.name}</div>
                    <div className="text-neutral-500">
                      {[item.size, item.color].filter(Boolean).join(" · ")} · x{item.quantity}
                    </div>
                  </div>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between text-lg font-semibold text-neutral-900">
              <span>Total</span>
              <span>{formatPrice(selected.total_amount)}</span>
            </div>

            {selected.customer_phone && (
              <p className="mt-3 text-sm text-neutral-600">Téléphone : {selected.customer_phone}</p>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 border-t border-neutral-200 pt-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700">Statut</label>
                <select
                  name="status"
                  defaultValue={selected.status}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                >
                  {Object.entries(STATUS_LABEL).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700">Notes internes</label>
                <textarea
                  name="admin_notes"
                  rows={3}
                  defaultValue={selected.admin_notes ?? ""}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90 disabled:opacity-50"
              >
                {saving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </form>
          </div>
        )}
      </Modal>
    </div>
  );
}
