import { createAdminClient } from "@/lib/supabase/admin";
import { CategoriesManager } from "@/components/admin/CategoriesManager";
import type { Category } from "@/types/database.types";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const supabase = createAdminClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("display_order")
    .returns<Category[]>();

  return <CategoriesManager categories={categories ?? []} />;
}
