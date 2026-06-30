"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogoUploader } from "@/components/quote/LogoUploader";

export function QuoteForm() {
  const router = useRouter();
  const [logo, setLogo] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    if (logo) formData.set("logo", logo);

    const quote = {
      customerName: String(formData.get("customer_name") ?? ""),
      customerBrand: String(formData.get("customer_brand") ?? ""),
      packagingType: String(formData.get("packaging_type") ?? ""),
      size: String(formData.get("size") ?? ""),
      color: String(formData.get("color") ?? ""),
      quantity: Number(formData.get("quantity") ?? 1),
    };

    try {
      const res = await fetch("/api/quotes", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Échec de l'envoi du devis");

      sessionStorage.setItem("lastQuote", JSON.stringify(quote));
      router.push("/devis/confirmation");
    } catch {
      setError("Une erreur est survenue, merci de réessayer.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
      <div>
        <label className="block text-sm font-medium text-neutral-700">Votre nom</label>
        <input
          name="customer_name"
          required
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">Votre téléphone</label>
        <input
          name="customer_phone"
          required
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">Nom de votre marque (optionnel)</label>
        <input
          name="customer_brand"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">Type de packaging</label>
        <input
          name="packaging_type"
          required
          placeholder="Ex : sac papier, boîte cadeau..."
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700">Taille souhaitée</label>
          <input name="size" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700">Couleur souhaitée</label>
          <input name="color" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">Quantité</label>
        <input
          name="quantity"
          type="number"
          min={1}
          required
          defaultValue={1}
          className="mt-1 w-32 rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <LogoUploader onChange={setLogo} />

      <div>
        <label className="block text-sm font-medium text-neutral-700">Notes (optionnel)</label>
        <textarea
          name="notes"
          rows={3}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-brand-orange px-5 py-3 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90 disabled:opacity-50"
      >
        {submitting ? "Envoi..." : "Envoyer ma demande de devis"}
      </button>
    </form>
  );
}
