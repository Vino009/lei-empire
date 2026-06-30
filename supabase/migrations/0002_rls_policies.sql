alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table product_variants enable row level security;
alter table quotes enable row level security;
alter table orders enable row level security;

-- Lecture publique des catégories
create policy "public read categories" on categories
  for select using (true);

-- Lecture publique des produits publiés uniquement
create policy "public read published products" on products
  for select using (is_published = true);

-- Lecture publique des photos rattachées à un produit publié
create policy "public read product images" on product_images
  for select using (
    exists (
      select 1 from products
      where products.id = product_images.product_id
      and products.is_published = true
    )
  );

-- Lecture publique des variantes rattachées à un produit publié
create policy "public read variants" on product_variants
  for select using (
    exists (
      select 1 from products
      where products.id = product_variants.product_id
      and products.is_published = true
    )
  );

-- Le visiteur peut créer un devis ou une commande, mais pas les lire/modifier
create policy "public insert quotes" on quotes
  for insert with check (true);

create policy "public insert orders" on orders
  for insert with check (true);

-- Tout le CRUD admin (lecture des non-publiés, update, delete sur produits/quotes/orders)
-- passe par le client service_role côté route handlers serveur, qui bypass RLS.
-- Un seul compte admin pour la V1 : pas de policies "authenticated" supplémentaires nécessaires.
