import { QuoteForm } from "@/components/quote/QuoteForm";

export default function QuotePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-neutral-900">Devis personnalisé</h1>
      <p className="mt-2 text-neutral-500">
        Vous avez une marque et souhaitez du packaging avec votre logo ? Envoyez-nous vos
        spécifications et votre logo, nous revenons vers vous avec un devis.
      </p>
      <div className="mt-6">
        <QuoteForm />
      </div>
    </div>
  );
}
