import { formatDate } from "@/lib/format";
import { STOCK_STATUS_LABEL, STOCK_STATUS_CLASSES } from "@/lib/stock";
import type { StockStatus } from "@/types/database.types";

export function StockBadge({ status, restockDate }: { status: StockStatus; restockDate?: string | null }) {
  const label =
    status === "coming_soon" && restockDate
      ? `Disponible le ${formatDate(restockDate)}`
      : STOCK_STATUS_LABEL[status];

  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${STOCK_STATUS_CLASSES[status]}`}>
      {label}
    </span>
  );
}
