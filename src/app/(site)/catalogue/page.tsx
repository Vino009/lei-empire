import { createClient } from "@/lib/supabase/server";
import { ProductCard, type ProductCardData } from "@/components/catalog/ProductCard";
import { ProductFilters } from "@/components/catalog/ProductFilters";
import type { Category } from "@/types/database.types";

export const revalidate = 60;

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; stock?: string }>;
}) {
  const { category, stock } = await searchParams;
  const supabase = await createClient();

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("display_order")
    .returns<Category[]>();

  let query = supabase
    .from("products")
    .select("*, images:product_images(*), variants:product_variants(*), category:categories(slug)")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (stock) query = query.eq("stock_status", stock);

  const { data: rawProducts } = await query.returns<
    (ProductCardData & { category: { slug: string } | null })[]
  >();

  const products = category
    ? rawProducts?.filter((p) => p.category?.slug === category)
    : rawProducts;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-neutral-900">Catalogue</h1>
      <p className="mt-1 text-neutral-500">
        Packaging de gros, prix grossiste, livré à Cotonou et environs.
      </p>

      <div className="mt-6">
        <ProductFilters categories={categories ?? []} activeCategory={category} activeStock={stock} />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {(!products || products.length === 0) && (
        <p className="mt-10 text-center text-neutral-400">Aucun produit ne correspond à ces filtres.</p>
      )}
    </div>
  );
}
