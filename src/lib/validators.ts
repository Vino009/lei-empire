import { z } from "zod";

export const stockStatusSchema = z.enum(["in_stock", "out_of_stock", "coming_soon"]);

export const categorySchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  slug: z.string().min(1, "Le slug est requis"),
  display_order: z.coerce.number().int().default(0),
});

export const productSchema = z
  .object({
    name: z.string().min(1, "Le nom est requis"),
    slug: z.string().min(1, "Le slug est requis"),
    category_id: z.string().uuid("La catégorie est requise"),
    description: z.string().min(1, "La description est requise"),
    base_price: z.coerce.number().nonnegative("Le prix de base est requis"),
    is_customizable: z.coerce.boolean().default(false),
    is_published: z.coerce.boolean().default(true),
    stock_status: stockStatusSchema.default("in_stock"),
    restock_date: z.string().optional().nullable(),
  })
  .refine((data) => data.stock_status !== "coming_soon" || Boolean(data.restock_date), {
    message: "La date d'arrivage est requise quand le statut est \"Bientôt disponible\"",
    path: ["restock_date"],
  });

export const variantSchema = z.object({
  size: z.string().optional().nullable(),
  color: z.string().optional().nullable(),
  price: z.coerce.number().nonnegative(),
  stock_quantity: z.coerce.number().int().nonnegative().default(0),
  stock_status: stockStatusSchema.default("in_stock"),
  sku: z.string().optional().nullable(),
});

export const quoteFormSchema = z.object({
  customer_name: z.string().min(1, "Le nom est requis"),
  customer_phone: z.string().min(8, "Numéro de téléphone invalide"),
  customer_brand: z.string().optional(),
  packaging_type: z.string().min(1, "Le type de packaging est requis"),
  size: z.string().optional(),
  color: z.string().optional(),
  quantity: z.coerce.number().int().positive("La quantité doit être positive"),
  notes: z.string().optional(),
});

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
