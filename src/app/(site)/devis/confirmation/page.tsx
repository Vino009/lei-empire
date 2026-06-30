"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buildQuoteMessage, getWhatsAppLink } from "@/lib/whatsapp";

interface LastQuote {
  customerName: string;
  customerBrand: string;
  packagingType: string;
  size: string;
  color: string;
  quantity: number;
}

export default function QuoteConfirmationPage() {
  const [quote, setQuote] = useState<LastQuote | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("lastQuote");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating client-only state from sessionStorage post-mount, unavoidable
    if (raw) setQuote(JSON.parse(raw));
  }, []);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER_1 ?? "";

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold text-neutral-900">Demande envoyée !</h1>
      <p className="mt-3 text-neutral-500">
        Nous avons bien reçu votre demande de devis et votre logo. Nous revenons vers vous très
        vite.
      </p>

      {quote && (
        <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 text-left text-sm text-neutral-700">
          <p><strong>Type :</strong> {quote.packagingType}</p>
          {quote.size && <p><strong>Taille :</strong> {quote.size}</p>}
          {quote.color && <p><strong>Couleur :</strong> {quote.color}</p>}
          <p><strong>Quantité :</strong> {quote.quantity}</p>
        </div>
      )}

      {quote && (
        <a
          href={getWhatsAppLink(
            whatsappNumber,
            buildQuoteMessage({
              customerName: quote.customerName,
              customerBrand: quote.customerBrand || undefined,
              packagingType: quote.packagingType,
              size: quote.size || undefined,
              color: quote.color || undefined,
              quantity: quote.quantity,
            })
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block w-full rounded-lg bg-brand-green px-5 py-3 text-sm font-medium text-neutral-900 hover:bg-brand-green/90"
        >
          Accélérer en envoyant aussi sur WhatsApp
        </a>
      )}

      <Link href="/catalogue" className="mt-6 block text-sm font-medium underline">
        Retour au catalogue
      </Link>
    </div>
  );
}
