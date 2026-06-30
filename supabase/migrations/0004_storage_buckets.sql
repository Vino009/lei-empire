-- Bucket public pour les photos produits
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

-- Bucket privé pour les logos clients envoyés avec les devis personnalisés
insert into storage.buckets (id, name, public)
values ('quote-logos', 'quote-logos', false)
on conflict (id) do nothing;

-- Lecture publique des photos produits
create policy "public read product photos"
  on storage.objects for select
  using (bucket_id = 'products');

-- N'importe qui peut uploader un logo lors d'une demande de devis (insert uniquement)
create policy "public upload quote logos"
  on storage.objects for insert
  with check (bucket_id = 'quote-logos');

-- Aucune policy de lecture publique sur quote-logos : la lecture admin se fait
-- via une signed URL générée côté serveur avec le client service_role (bypass RLS).
