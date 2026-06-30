import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProductCard, type ProductCardData } from "@/components/catalog/ProductCard";
import { HeroCarousel } from "@/components/HeroCarousel";
import type { Category } from "@/types/database.types";

export const revalidate = 60;

export default async function HomePage() {
  const supabase = await createClient();

  const [{ data: categories }, { data: featured }] = await Promise.all([
    supabase.from("categories").select("*").order("display_order").returns<Category[]>(),
    supabase
      .from("products")
      .select("*, images:product_images(*), variants:product_variants(*)")
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .limit(4)
      .returns<ProductCardData[]>(),
  ]);

  return (
    <div>
      <HeroCarousel />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-xl font-semibold text-neutral-900">Catégories</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalogue?category=${cat.slug}`}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-900"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {featured && featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl font-semibold text-neutral-900">Nouveautés</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
