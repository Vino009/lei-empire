"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { buildOrderMessage, getWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppCheckoutButton({
  customerName,
  customerPhone,
}: {
  customerName: string;
  customerPhone: string;
}) {
  const { items, clear } = useCart();
  const [sending, setSending] = useState(false);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER_1 ?? "";

  async function handleCheckout() {
    if (items.length === 0) return;
    setSending(true);

    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customerName: customerName || null,
          customerPhone: customerPhone || null,
          whatsappNumberUsed: whatsappNumber,
        }),
      });
    } finally {
      const message = buildOrderMessage(items, customerName || undefined);
      window.open(getWhatsAppLink(whatsappNumber, message), "_blank");
      clear();
      setSending(false);
    }
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={items.length === 0 || sending}
      className="w-full rounded-lg bg-brand-green px-5 py-3 text-sm font-medium text-neutral-900 hover:bg-brand-green/90 disabled:opacity-50"
    >
      {sending ? "Préparation..." : "Commander sur WhatsApp"}
    </button>
  );
}
