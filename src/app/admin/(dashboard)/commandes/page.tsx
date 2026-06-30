import { createAdminClient } from "@/lib/supabase/admin";
import { OrdersManager } from "@/components/admin/OrdersManager";
import type { Order } from "@/types/database.types";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const supabase = createAdminClient();

  let query = supabase.from("orders").select("*").order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  const { data: orders } = await query.returns<Order[]>();

  return <OrdersManager orders={orders ?? []} activeStatus={status} />;
}
