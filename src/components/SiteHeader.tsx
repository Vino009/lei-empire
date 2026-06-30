import Link from "next/link";
import Image from "next/image";
import { CartIconLink } from "@/components/cart/CartIconLink";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b-2 border-brand-orange bg-neutral-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center">
          <Image src="/icons/logo.png" alt="Packaging2luxe" width={321} height={60} className="h-7 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-neutral-300">
          <Link href="/catalogue" className="hidden hover:text-brand-green sm:inline">Catalogue</Link>
          <Link href="/devis" className="hidden hover:text-brand-green sm:inline">Devis personnalisé</Link>
          <span className="hidden sm:inline-flex">
            <CartIconLink />
          </span>
        </nav>
      </div>
    </header>
  );
}
