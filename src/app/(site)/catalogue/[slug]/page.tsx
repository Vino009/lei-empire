import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { VariantSelector } from "@/components/catalog/VariantSelector";
import type { Product, ProductImage, ProductVariant } from "@/types/database.types";

export const revalidate = 60;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*, images:product_images(*), variants:product_variants(*)")
    .eq("slug", slug)
    .eq("is_published", true)
    .single<Product & { images: ProductImage[]; variants: ProductVariant[] }>();

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link href="/catalogue" className="text-sm text-neutral-500">
        ← Retour au catalogue
      </Link>

      <div className="mt-4 grid gap-10 md:grid-cols-2">
        <ProductGallery images={product.images} productName={product.name} />

        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">{product.name}</h1>
          {product.description && (
            <p className="mt-2 text-neutral-600">{product.description}</p>
          )}

          <div className="mt-6">
            <VariantSelector product={product} variants={product.variants} />
          </div>

          {product.is_customizable && (
            <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-sm text-neutral-700">
                Ce produit peut être personnalisé avec votre logo.
              </p>
              <Link
                href="/devis"
                className="mt-2 inline-block text-sm font-medium text-neutral-900 underline"
              >
                Demander un devis personnalisé →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
