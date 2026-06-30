import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { quoteFormSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const formData = await request.formData();

  const parsed = quoteFormSchema.safeParse({
    customer_name: formData.get("customer_name"),
    customer_phone: formData.get("customer_phone"),
    customer_brand: formData.get("customer_brand") || undefined,
    packaging_type: formData.get("packaging_type"),
    size: formData.get("size") || undefined,
    color: formData.get("color") || undefined,
    quantity: formData.get("quantity"),
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const supabase = createAdminClient();
  let logoStoragePath: string | null = null;

  const logo = formData.get("logo") as File | null;
  if (logo && logo.size > 0) {
    const ext = logo.name.split(".").pop();
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from("quote-logos").upload(path, logo);
    if (uploadError) return NextResponse.json({ error: uploadError.message }, { status: 500 });
    logoStoragePath = path;
  }

  const { data, error } = await supabase
    .from("quotes")
    .insert({
      customer_name: parsed.data.customer_name,
      customer_phone: parsed.data.customer_phone,
      customer_brand: parsed.data.customer_brand || null,
      packaging_type: parsed.data.packaging_type,
      size: parsed.data.size || null,
      color: parsed.data.color || null,
      quantity: parsed.data.quantity,
      notes: parsed.data.notes || null,
      logo_storage_path: logoStoragePath,
      status: "new",
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ id: data.id });
}
