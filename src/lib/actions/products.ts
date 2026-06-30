"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { productSchema, variantSchema } from "@/lib/validators";
import type { StockStatus } from "@/types/database.types";

function parseProductForm(formData: FormData) {
  return productSchema.parse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    category_id: formData.get("category_id") || null,
    description: formData.get("description") || null,
    base_price: formData.get("base_price") || null,
    is_customizable: formData.get("is_customizable") === "on",
    is_published: formData.get("is_published") === "on",
    stock_status: formData.get("stock_status"),
    restock_date: formData.get("restock_date") || null,
  });
}

function parseVariants(formData: FormData) {
  const raw = String(formData.get("variants") ?? "[]");
  const items: unknown[] = JSON.parse(raw);
  return items.map((item) => variantSchema.parse(item));
}

export async function createProduct(formData: FormData) {
  const product = parseProductForm(formData);
  const variants = parseVariants(formData);

  const supabase = createAdminClient();
  const { data, error } = await supabase.from("products").insert(product).select("id").single();
  if (error) throw new Error(error.message);

  if (variants.length > 0) {
    const { error: variantsError } = await supabase
      .from("product_variants")
      .insert(variants.map((v) => ({ ...v, product_id: data.id })));
    if (variantsError) throw new Error(variantsError.message);
  }

  revalidatePath("/admin/produits");
  revalidatePath("/catalogue");
  return { id: data.id as string };
}

export async function updateProduct(productId: string, formData: FormData) {
  const product = parseProductForm(formData);
  const variants = parseVariants(formData);

  const supabase = createAdminClient();
  const { error } = await supabase.from("products").update(product).eq("id", productId);
  if (error) throw new Error(error.message);

  const { error: deleteError } = await supabase
    .from("product_variants")
    .delete()
    .eq("product_id", productId);
  if (deleteError) throw new Error(deleteError.message);

  if (variants.length > 0) {
    const { error: variantsError } = await supabase
      .from("product_variants")
      .insert(variants.map((v) => ({ ...v, product_id: productId })));
    if (variantsError) throw new Error(variantsError.message);
  }

  revalidatePath("/admin/produits");
  revalidatePath("/catalogue");
  revalidatePath(`/catalogue/${product.slug}`);
}

export async function deleteProduct(productId: string) {
  const supabase = createAdminClient();
  const { data: images } = await supabase
    .from("product_images")
    .select("storage_path")
    .eq("product_id", productId);

  if (images && images.length > 0) {
    await supabase.storage.from("products").remove(images.map((img) => img.storage_path));
  }

  const { error } = await supabase.from("products").delete().eq("id", productId);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/produits");
  revalidatePath("/catalogue");
}

export async function setStockStatus(productId: string, status: StockStatus, restockDate?: string | null) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .update({ stock_status: status, restock_date: restockDate ?? null })
    .eq("id", productId)
    .select("slug")
    .single();
  if (error) throw new Error(error.message);

  revalidatePath("/admin/produits");
  revalidatePath("/catalogue");
  if (data) revalidatePath(`/catalogue/${data.slug}`);
}

export async function uploadProductImages(productId: string, formData: FormData) {
  const files = formData.getAll("images") as File[];
  if (files.length === 0) return [];

  const supabase = createAdminClient();
  const { data: existing } = await supabase
    .from("product_images")
    .select("display_order")
    .eq("product_id", productId)
    .order("display_order", { ascending: false })
    .limit(1);

  let nextOrder = (existing?.[0]?.display_order ?? -1) + 1;
  const inserted = [];

  for (const file of files) {
    if (file.size === 0) continue;
    const ext = file.name.split(".").pop();
    const path = `${productId}/${crypto.randomUUID()}.${ext}`;

    const { error: uploadError } = await supabase.storage.from("products").upload(path, file);
    if (uploadError) throw new Error(uploadError.message);

    const { data: row, error: insertError } = await supabase
      .from("product_images")
      .insert({ product_id: productId, storage_path: path, display_order: nextOrder })
      .select()
      .single();
    if (insertError) throw new Error(insertError.message);
    inserted.push(row);

    nextOrder += 1;
  }

  revalidatePath("/admin/produits");
  revalidatePath("/catalogue");
  return inserted;
}

export async function deleteProductImage(imageId: string, storagePath: string, productId: string) {
  const supabase = createAdminClient();
  await supabase.storage.from("products").remove([storagePath]);
  const { error } = await supabase.from("product_images").delete().eq("id", imageId);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/produits");
  revalidatePath("/catalogue");
}
