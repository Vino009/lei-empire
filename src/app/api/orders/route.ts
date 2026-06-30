import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { cartTotal, type CartItem } from "@/lib/cart";

export async function POST(request: Request) {
  const body = await request.json();
  const items: CartItem[] = body.items ?? [];
  const customerName: string | null = body.customerName ?? null;
  const customerPhone: string | null = body.customerPhone ?? null;
  const whatsappNumberUsed: string | null = body.whatsappNumberUsed ?? null;

  if (items.length === 0) {
    return NextResponse.json({ error: "Panier vide" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .insert({
      customer_name: customerName,
      customer_phone: customerPhone,
      items: items.map((item) => ({
        product_id: item.productId,
        variant_id: item.variantId,
        name: item.name,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: item.price,
      })),
      total_amount: cartTotal(items),
      whatsapp_number_used: whatsappNumberUsed,
      status: "new",
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ id: data.id });
}
