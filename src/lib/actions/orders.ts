"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import type { OrderStatus } from "@/types/database.types";

export async function updateOrder(orderId: string, formData: FormData) {
  const status = formData.get("status") as OrderStatus;
  const adminNotes = String(formData.get("admin_notes") ?? "");

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("orders")
    .update({ status, admin_notes: adminNotes || null })
    .eq("id", orderId);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/commandes");
  revalidatePath(`/admin/commandes/${orderId}`);
}
