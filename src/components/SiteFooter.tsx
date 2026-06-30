import Link from "next/link";
import Image from "next/image";
import { MapPin, MessageCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatBeninPhone } from "@/lib/format";
import { getWhatsAppLink } from "@/lib/whatsapp";
import type { Category } from "@/types/database.types";

const NAV_LINKS = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/devis", label: "Devis personnalisé" },
  { href: "/panier", label: "Panier" },
];

export async function SiteFooter() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("display_order")
    .returns<Category[]>();

  const whatsappNumbers = [
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER_1,
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER_2,
  ].filter((n): n is string => Boolean(n));

  return (
    <footer className="border-t-2 border-brand-orange bg-neutral-900 text-neutral-300">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-x-10 gap-y-8 px-4 py-12">
        <div className="w-full max-w-xs sm:w-auto">
          <Image src="/icons/logo.png" alt="Packaging2luxe" width={321} height={60} className="h-8 w-auto" />
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">
            Packaging tout genre, à prix grossiste. Sacs, boîtes et impression personnalisée pour
            votre marque.
          </p>
        </div>

        <div className="min-w-[140px]">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Navigation</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-brand-green">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {categories && categories.length > 0 && (
          <div className="min-w-[140px]">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Catégories
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/catalogue?category=${cat.slug}`}
                    className="transition-colors hover:text-brand-green"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="min-w-[160px]">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Contact</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand-orange" />
              <span>Gbêdjromèdè, Cotonou, Bénin</span>
            </li>
            {whatsappNumbers.map((number) => (
              <li key={number}>
                <a
                  href={getWhatsAppLink(number, "Bonjour Leï Empire 👋")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-brand-green"
                >
                  <MessageCircle size={16} className="shrink-0 text-brand-green" />
                  {formatBeninPhone(number)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 pt-4 pb-20 text-xs text-neutral-500 sm:pb-4">
          © {new Date().getFullYear()} Leï Empire — Packaging2Luxe. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
