import { createAdminClient } from "@/lib/supabase/admin";
import { ProductsManager } from "@/components/admin/ProductsManager";
import type { Category } from "@/types/database.types";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const supabase = createAdminClient();
  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase
      .from("products")
      .select("*, category:categories(name), images:product_images(*), variants:product_variants(*)")
      .order("created_at", { ascending: false }),
    supabase.from("categories").select("*").order("display_order").returns<Category[]>(),
  ]);

  return <ProductsManager products={products ?? []} categories={categories ?? []} />;
}
