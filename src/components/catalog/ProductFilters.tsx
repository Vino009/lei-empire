import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Category } from "@/types/database.types";

const STOCK_FILTERS = [
  { value: "", label: "Tous" },
  { value: "in_stock", label: "En stock" },
  { value: "coming_soon", label: "Bientôt disponible" },
];

export function ProductFilters({
  categories,
  activeCategory,
  activeStock,
}: {
  categories: Category[];
  activeCategory?: string;
  activeStock?: string;
}) {
  function buildHref(params: { category?: string; stock?: string }) {
    const search = new URLSearchParams();
    const category = params.category ?? activeCategory;
    const stock = params.stock ?? activeStock;
    if (category) search.set("category", category);
    if (stock) search.set("stock", stock);
    const query = search.toString();
    return query ? `/catalogue?${query}` : "/catalogue";
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Link
          href={buildHref({ category: "" })}
          className={cn(
            "rounded-full border px-3 py-1.5 text-sm font-medium",
            !activeCategory ? "border-brand-orange bg-brand-orange text-neutral-900" : "border-neutral-300 text-neutral-700"
          )}
        >
          Toutes les catégories
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={buildHref({ category: cat.slug })}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm font-medium",
              activeCategory === cat.slug
                ? "border-brand-orange bg-brand-orange text-neutral-900"
                : "border-neutral-300 text-neutral-700"
            )}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {STOCK_FILTERS.map((filter) => (
          <Link
            key={filter.value}
            href={buildHref({ stock: filter.value })}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              (activeStock ?? "") === filter.value
                ? "border-brand-green text-green-800"
                : "border-neutral-200 text-neutral-500"
            )}
          >
            {filter.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
