-- Catégories de produits (sacs papier, ziplock, sacs glacières, boîtes cadeaux, etc.)
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Produits
create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  name text not null,
  slug text unique not null,
  description text,
  base_price numeric(10,2),
  is_customizable boolean not null default false,
  is_published boolean not null default true,
  stock_status text not null default 'in_stock'
    check (stock_status in ('in_stock', 'out_of_stock', 'coming_soon')),
  restock_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index products_category_id_idx on products(category_id);
create index products_stock_status_idx on products(stock_status);

-- Photos produit (plusieurs par produit)
create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  storage_path text not null,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create index product_images_product_id_idx on product_images(product_id);

-- Variantes (taille/couleur) avec prix et stock propres
create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  size text,
  color text,
  price numeric(10,2) not null,
  stock_quantity int not null default 0,
  stock_status text not null default 'in_stock'
    check (stock_status in ('in_stock', 'out_of_stock', 'coming_soon')),
  sku text,
  created_at timestamptz not null default now()
);

create index product_variants_product_id_idx on product_variants(product_id);

-- Devis personnalisés (packaging avec logo client)
create table quotes (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_phone text not null,
  customer_brand text,
  packaging_type text not null,
  size text,
  color text,
  quantity int not null,
  logo_storage_path text,
  notes text,
  estimated_price numeric(10,2),
  status text not null default 'new'
    check (status in ('new', 'in_discussion', 'quoted', 'confirmed', 'rejected')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index quotes_status_idx on quotes(status);

-- Commandes envoyées via WhatsApp (suivi, pas de paiement en ligne)
create table orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text,
  customer_phone text,
  items jsonb not null,
  total_amount numeric(10,2),
  whatsapp_number_used text,
  status text not null default 'new'
    check (status in ('new', 'in_discussion', 'confirmed', 'delivered', 'cancelled')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index orders_status_idx on orders(status);

-- updated_at automatique
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger products_set_updated_at before update on products
  for each row execute function set_updated_at();

create trigger quotes_set_updated_at before update on quotes
  for each row execute function set_updated_at();

create trigger orders_set_updated_at before update on orders
  for each row execute function set_updated_at();
