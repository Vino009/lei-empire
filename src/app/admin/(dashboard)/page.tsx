import Link from "next/link";
import {
  ShoppingBag,
  FileText,
  AlertTriangle,
  PackagePlus,
  ArrowRight,
  Package,
  Tags,
  Sparkles,
} from "lucide-react";
import { createAdminClient } from "@/lib/supabase/admin";
import { AnimatedNumber } from "@/components/admin/AnimatedNumber";
import { formatPrice, formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, Quote } from "@/types/database.types";

export const dynamic = "force-dynamic";

async function getDashboardData() {
  const supabase = createAdminClient();

  const [
    outOfStock,
    comingSoon,
    newQuotes,
    newOrders,
    totalProducts,
    totalCategories,
    recentOrders,
    recentQuotes,
  ] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }).eq("stock_status", "out_of_stock"),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("stock_status", "coming_soon"),
    supabase.from("quotes").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("categories").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(4).returns<Order[]>(),
    supabase.from("quotes").select("*").order("created_at", { ascending: false }).limit(4).returns<Quote[]>(),
  ]);

  const activity = [
    ...(recentOrders.data ?? []).map((o) => ({
      kind: "order" as const,
      id: o.id,
      title: o.customer_name || "Client",
      subtitle: formatPrice(o.total_amount),
      created_at: o.created_at,
    })),
    ...(recentQuotes.data ?? []).map((q) => ({
      kind: "quote" as const,
      id: q.id,
      title: q.customer_name,
      subtitle: q.packaging_type,
      created_at: q.created_at,
    })),
  ]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 6);

  return {
    outOfStock: outOfStock.count ?? 0,
    comingSoon: comingSoon.count ?? 0,
    newQuotes: newQuotes.count ?? 0,
    newOrders: newOrders.count ?? 0,
    totalProducts: totalProducts.count ?? 0,
    totalCategories: totalCategories.count ?? 0,
    activity,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardData();

  const cards = [
    {
      label: "Nouvelles commandes",
      value: stats.newOrders,
      href: "/admin/commandes",
      icon: ShoppingBag,
      iconBg: "bg-brand-orange",
    },
    {
      label: "Nouveaux devis",
      value: stats.newQuotes,
      href: "/admin/devis",
      icon: FileText,
      iconBg: "bg-brand-green",
    },
    {
      label: "Produits en rupture",
      value: stats.outOfStock,
      href: "/admin/produits",
      icon: AlertTriangle,
      iconBg: "bg-red-500",
    },
    {
      label: "Arrivages à venir",
      value: stats.comingSoon,
      href: "/admin/produits",
      icon: PackagePlus,
      iconBg: "bg-brand-orange",
    },
  ];

  const quickLinks = [
    { label: "Produits", count: stats.totalProducts, href: "/admin/produits", icon: Package },
    { label: "Catégories", count: stats.totalCategories, href: "/admin/categories", icon: Tags },
  ];

  const todayLabel = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-900 to-orange-950 p-6 text-white sm:p-8">
        <Sparkles className="absolute -right-4 -top-4 h-32 w-32 text-brand-orange/10" />
        <p className="text-sm capitalize text-neutral-400">{todayLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">Bonjour 👋</h1>
        <p className="mt-2 max-w-md text-sm text-neutral-300">
          Voici un aperçu de l&apos;activité de Packaging2luxe — stock, devis et commandes en un coup
          d&apos;œil.
        </p>
        <div className="mt-5 flex gap-6 text-sm">
          <div>
            <span className="text-lg font-semibold text-brand-orange">{stats.totalProducts}</span>{" "}
            <span className="text-neutral-400">produits actifs</span>
          </div>
          <div>
            <span className="text-lg font-semibold text-brand-green">{stats.totalCategories}</span>{" "}
            <span className="text-neutral-400">catégories</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map((card, i) => (
          <Link
            key={card.label}
            href={card.href}
            style={{ animationDelay: `${i * 80}ms` }}
            className="animate-fade-in-up group rounded-2xl border border-neutral-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className={cn("inline-flex rounded-xl p-2.5 text-white shadow-sm", card.iconBg)}>
                <card.icon size={18} />
              </div>
              {card.value > 0 && (
                <span className="h-2 w-2 animate-pulse-dot rounded-full bg-brand-orange" />
              )}
            </div>
            <div className="mt-4 text-3xl font-semibold text-neutral-900">
              <AnimatedNumber value={card.value} />
            </div>
            <div className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
              {card.label}
              <ArrowRight
                size={13}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          </Link>
        ))}
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="animate-fade-in flex-[2] rounded-2xl border border-neutral-200 bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Activité récente
          </h2>
          <div className="mt-4 divide-y divide-neutral-100">
            {stats.activity.map((item) => (
              <Link
                key={`${item.kind}-${item.id}`}
                href={item.kind === "order" ? "/admin/commandes" : "/admin/devis"}
                className="flex items-center gap-3 py-3 transition-colors hover:bg-neutral-50"
              >
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                    item.kind === "order" ? "bg-brand-orange/15 text-orange-700" : "bg-brand-green/15 text-green-700"
                  )}
                >
                  {item.kind === "order" ? <ShoppingBag size={15} /> : <FileText size={15} />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-neutral-900">{item.title}</p>
                  <p className="truncate text-xs text-neutral-500">{item.subtitle}</p>
                </div>
                <span className="shrink-0 text-xs text-neutral-400">
                  {formatRelativeTime(item.created_at)}
                </span>
              </Link>
            ))}
            {stats.activity.length === 0 && (
              <p className="py-6 text-center text-sm text-neutral-400">Aucune activité pour le moment.</p>
            )}
          </div>
        </div>

        <div className="animate-fade-in flex-1 space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Accès rapides
          </h2>
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
                  <link.icon size={16} />
                </div>
                <span className="text-sm font-medium text-neutral-900">{link.label}</span>
              </div>
              <span className="text-sm font-semibold text-neutral-400">{link.count}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
