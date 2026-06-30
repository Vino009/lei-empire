import type { StockStatus } from "@/types/database.types";

export const STOCK_STATUS_LABEL: Record<StockStatus, string> = {
  in_stock: "En stock",
  out_of_stock: "Rupture de stock",
  coming_soon: "Bientôt disponible",
};

export const STOCK_STATUS_CLASSES: Record<StockStatus, string> = {
  in_stock: "bg-brand-green/15 text-green-900",
  out_of_stock: "bg-red-100 text-red-800",
  coming_soon: "bg-brand-orange/15 text-orange-900",
};
