export interface CartItem {
  productId: string;
  variantId: string | null;
  name: string;
  size: string | null;
  color: string | null;
  price: number;
  quantity: number;
}

export const CART_STORAGE_KEY = "lei-empire-cart";

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function cartItemKey(productId: string, variantId: string | null): string {
  return `${productId}:${variantId ?? "base"}`;
}
