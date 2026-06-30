"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid2x2, FileText, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/catalogue", label: "Catalogue", icon: Grid2x2 },
  { href: "/devis", label: "Devis", icon: FileText },
];

export function SiteBottomNav() {
  const pathname = usePathname();
  const { items } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-neutral-200 bg-white sm:hidden">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            "flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium",
            isActive(href) ? "text-brand-orange" : "text-neutral-400"
          )}
        >
          <Icon size={20} />
          {label}
        </Link>
      ))}
      <Link
        href="/panier"
        className={cn(
          "relative flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium",
          isActive("/panier") ? "text-brand-orange" : "text-neutral-400"
        )}
      >
        <ShoppingBag size={20} />
        Panier
        {count > 0 && (
          <span className="absolute right-6 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-orange px-1 text-[10px] font-medium text-white">
            {count}
          </span>
        )}
      </Link>
    </nav>
  );
}
