"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { updateQuote } from "@/lib/actions/quotes";
import { buildQuoteMessage, getWhatsAppLink } from "@/lib/whatsapp";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Quote, QuoteStatus } from "@/types/database.types";

const STATUS_LABEL: Record<QuoteStatus, string> = {
  new: "Nouveau",
  in_discussion: "En discussion",
  quoted: "Devis envoyé",
  confirmed: "Confirmé",
  rejected: "Refusé",
};

const STATUSES: (QuoteStatus | "")[] = ["", "new", "in_discussion", "quoted", "confirmed", "rejected"];

type QuoteWithLogo = Quote & { logoUrl: string | null };

export function QuotesManager({
  quotes,
  activeStatus,
}: {
  quotes: QuoteWithLogo[];
  activeStatus?: string;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<QuoteWithLogo | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setError("");
    try {
      const formData = new FormData(e.currentTarget);
      await updateQuote(selected.id, formData);
      router.refresh();
      setSelected(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setSaving(false);
    }
  }

  const whatsappMessage = selected
    ? buildQuoteMessage({
        customerName: selected.customer_name,
        customerBrand: selected.customer_brand ?? undefined,
        packagingType: selected.packaging_type,
        size: selected.size ?? undefined,
        color: selected.color ?? undefined,
        quantity: selected.quantity,
      })
    : "";

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Devis personnalisés</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={s ? `/admin/devis?status=${s}` : "/admin/devis"}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              (activeStatus ?? "") === s
                ? "border-brand-orange bg-brand-orange text-neutral-900"
                : "border-neutral-300 text-neutral-700"
            )}
          >
            {s ? STATUS_LABEL[s] : "Tous"}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-3">
        {quotes.map((quote, i) => (
          <button
            key={quote.id}
            onClick={() => setSelected(quote)}
            style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
            className="animate-fade-in-up flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-green-700">
                <FileText size={16} />
              </div>
              <div>
                <div className="font-medium text-neutral-900">
                  {quote.customer_name} — {quote.packaging_type}
                </div>
                <div className="text-sm text-neutral-500">
                  Qté {quote.quantity} · {formatDate(quote.created_at)}
                </div>
              </div>
            </div>
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700">
              {STATUS_LABEL[quote.status]}
            </span>
          </button>
        ))}
        {quotes.length === 0 && <p className="text-sm text-neutral-400">Aucun devis pour le moment.</p>}
      </div>

      <Modal open={selected !== null} onClose={() => setSelected(null)} title={selected?.customer_name ?? "Devis"}>
        {selected && (
          <div>
            <p className="text-sm text-neutral-500">{formatDate(selected.created_at)}</p>

            <div className="mt-4 space-y-1 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm">
              <p>
                <strong>Téléphone :</strong> {selected.customer_phone}
              </p>
              {selected.customer_brand && (
                <p>
                  <strong>Marque :</strong> {selected.customer_brand}
                </p>
              )}
              <p>
                <strong>Type :</strong> {selected.packaging_type}
              </p>
              {selected.size && (
                <p>
                  <strong>Taille :</strong> {selected.size}
                </p>
              )}
              {selected.color && (
                <p>
                  <strong>Couleur :</strong> {selected.color}
                </p>
              )}
              <p>
                <strong>Quantité :</strong> {selected.quantity}
              </p>
              {selected.notes && (
                <p>
                  <strong>Notes :</strong> {selected.notes}
                </p>
              )}
            </div>

            {selected.logoUrl && (
              <div className="mt-4">
                <p className="text-sm font-medium text-neutral-700">Logo envoyé</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selected.logoUrl}
                  alt="Logo client"
                  className="mt-2 h-32 w-32 rounded-lg border border-neutral-200 object-contain"
                />
              </div>
            )}

            <a
              href={getWhatsAppLink(selected.customer_phone.replace(/\D/g, ""), whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-brand-green px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-brand-green/90"
            >
              Contacter sur WhatsApp
            </a>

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
                <label className="block text-sm font-medium text-neutral-700">Prix estimé (FCFA)</label>
                <input
                  name="estimated_price"
                  type="number"
                  min="0"
                  defaultValue={selected.estimated_price ?? ""}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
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
