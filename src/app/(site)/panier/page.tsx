"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { WhatsAppCheckoutButton } from "@/components/cart/WhatsAppCheckoutButton";
import { formatPrice } from "@/lib/format";
import { cartItemKey, cartTotal } from "@/lib/cart";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-neutral-900">Votre panier est vide</h1>
        <Link href="/catalogue" className="mt-4 inline-block text-sm font-medium underline">
          Parcourir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-neutral-900">Votre panier</h1>

      <ul className="mt-6 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
        {items.map((item) => (
          <li key={cartItemKey(item.productId, item.variantId)} className="flex items-center gap-4 p-4">
            <div className="flex-1">
              <div className="font-medium text-neutral-900">{item.name}</div>
              <div className="text-sm text-neutral-500">
                {[item.size, item.color].filter(Boolean).join(" · ")}
              </div>
              <div className="text-sm text-neutral-500">{formatPrice(item.price)}</div>
            </div>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(item.productId, item.variantId, Math.max(1, Number(e.target.value)))
              }
              className="w-16 rounded-lg border border-neutral-300 px-2 py-1.5 text-sm"
            />
            <button
              onClick={() => removeItem(item.productId, item.variantId)}
              className="rounded-md p-1.5 text-red-500 hover:bg-red-50"
            >
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between text-lg font-semibold text-neutral-900">
        <span>Total</span>
        <span>{formatPrice(cartTotal(items))}</span>
      </div>

      <div className="mt-6 space-y-3">
        <input
          placeholder="Votre nom (optionnel)"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Votre téléphone (optionnel)"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
        <WhatsAppCheckoutButton customerName={customerName} customerPhone={customerPhone} />
      </div>
    </div>
  );
}
