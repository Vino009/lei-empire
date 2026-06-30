import Link from "next/link";
import { getProductImageUrl } from "@/lib/storage";
import { formatPrice } from "@/lib/format";
import { StockBadge } from "@/components/catalog/StockBadge";
import type { Product, ProductImage, ProductVariant } from "@/types/database.types";

export interface ProductCardData extends Product {
  images: ProductImage[];
  variants: ProductVariant[];
}

function priceLabel(product: ProductCardData): string {
  if (product.variants.length === 0) return formatPrice(product.base_price);

  const prices = product.variants.map((v) => v.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? formatPrice(min) : `${formatPrice(min)} - ${formatPrice(max)}`;
}

export function ProductCard({ product }: { product: ProductCardData }) {
  const cover = product.images[0];

  return (
    <Link
      href={`/catalogue/${product.slug}`}
      className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square bg-neutral-100">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getProductImageUrl(cover.storage_path)}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
            Pas de photo
          </div>
        )}
        <div className="absolute left-2 top-2">
          <StockBadge status={product.stock_status} restockDate={product.restock_date} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-neutral-900">{product.name}</h3>
        <p className="mt-1 text-sm text-neutral-500">{priceLabel(product)}</p>
      </div>
    </Link>
  );
}
