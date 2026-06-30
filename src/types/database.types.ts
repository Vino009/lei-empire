export type StockStatus = "in_stock" | "out_of_stock" | "coming_soon";
export type QuoteStatus = "new" | "in_discussion" | "quoted" | "confirmed" | "rejected";
export type OrderStatus = "new" | "in_discussion" | "confirmed" | "delivered" | "cancelled";

export interface Category {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  base_price: number | null;
  is_customizable: boolean;
  is_published: boolean;
  stock_status: StockStatus;
  restock_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  storage_path: string;
  display_order: number;
  created_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  size: string | null;
  color: string | null;
  price: number;
  stock_quantity: number;
  stock_status: StockStatus;
  sku: string | null;
  created_at: string;
}

export interface Quote {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_brand: string | null;
  packaging_type: string;
  size: string | null;
  color: string | null;
  quantity: number;
  logo_storage_path: string | null;
  notes: string | null;
  estimated_price: number | null;
  status: QuoteStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  product_id: string;
  variant_id: string | null;
  name: string;
  size: string | null;
  color: string | null;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customer_name: string | null;
  customer_phone: string | null;
  items: OrderItem[];
  total_amount: number | null;
  whatsapp_number_used: string | null;
  status: OrderStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductWithRelations extends Product {
  category: Category | null;
  images: ProductImage[];
  variants: ProductVariant[];
}
