"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Package, Tags, FileText, ShoppingBag, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { href: "/admin", label: "Accueil", icon: LayoutDashboard },
  { href: "/admin/produits", label: "Produits", icon: Package },
  { href: "/admin/categories", label: "Catégories", icon: Tags },
  { href: "/admin/devis", label: "Devis", icon: FileText },
  { href: "/admin/commandes", label: "Commandes", icon: ShoppingBag },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <>
      <aside className="hidden w-56 flex-col border-r border-neutral-200 bg-white p-4 md:flex">
        <div className="mb-6 px-2">
          <Image src="/icons/logo.png" alt="Packaging2luxe" width={321} height={60} className="h-7 w-auto" />
        </div>
        <nav className="flex flex-1 flex-col gap-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(href)
                  ? "bg-brand-orange text-neutral-900"
                  : "text-neutral-600 hover:bg-neutral-100"
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100"
        >
          <LogOut size={18} />
          Déconnexion
        </button>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-neutral-200 bg-white md:hidden">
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
        <button
          onClick={handleLogout}
          className="flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium text-neutral-400"
        >
          <LogOut size={20} />
          Sortir
        </button>
      </nav>
    </>
  );
}
