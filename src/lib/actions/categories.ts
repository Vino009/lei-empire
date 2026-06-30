"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { categorySchema, slugify } from "@/lib/validators";

export async function createCategory(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const parsed = categorySchema.parse({
    name,
    slug: slugify(name),
    display_order: formData.get("display_order") ?? 0,
  });

  const supabase = createAdminClient();
  const { error } = await supabase.from("categories").insert(parsed);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/categories");
  revalidatePath("/catalogue");
}

export async function updateCategory(id: string, formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const parsed = categorySchema.parse({
    name,
    slug: slugify(name),
    display_order: formData.get("display_order") ?? 0,
  });

  const supabase = createAdminClient();
  const { error } = await supabase.from("categories").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/categories");
  revalidatePath("/catalogue");
}

export async function deleteCategory(id: string) {
  const supabase = createAdminClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/categories");
  revalidatePath("/catalogue");
}
