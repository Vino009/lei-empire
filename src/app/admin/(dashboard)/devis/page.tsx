import { createAdminClient } from "@/lib/supabase/admin";
import { QuotesManager } from "@/components/admin/QuotesManager";
import type { Quote } from "@/types/database.types";

export const dynamic = "force-dynamic";

export default async function AdminQuotesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const supabase = createAdminClient();

  let query = supabase.from("quotes").select("*").order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  const { data: quotes } = await query.returns<Quote[]>();

  const quotesWithLogo = await Promise.all(
    (quotes ?? []).map(async (quote) => {
      let logoUrl: string | null = null;
      if (quote.logo_storage_path) {
        const { data } = await supabase.storage
          .from("quote-logos")
          .createSignedUrl(quote.logo_storage_path, 3600);
        logoUrl = data?.signedUrl ?? null;
      }
      return { ...quote, logoUrl };
    })
  );

  return <QuotesManager quotes={quotesWithLogo} activeStatus={status} />;
}
