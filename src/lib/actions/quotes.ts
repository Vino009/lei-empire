"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import type { QuoteStatus } from "@/types/database.types";

export async function updateQuote(quoteId: string, formData: FormData) {
  const status = formData.get("status") as QuoteStatus;
  const estimatedPriceRaw = formData.get("estimated_price");
  const adminNotes = String(formData.get("admin_notes") ?? "");

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("quotes")
    .update({
      status,
      estimated_price: estimatedPriceRaw ? Number(estimatedPriceRaw) : null,
      admin_notes: adminNotes || null,
    })
    .eq("id", quoteId);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/devis");
  revalidatePath(`/admin/devis/${quoteId}`);
}
