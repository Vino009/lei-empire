# Leï Empire — Packaging2Luxe

PWA de catalogue et de commandes pour Packaging2Luxe (Cotonou, Bénin) : catalogue produits, commande via WhatsApp, devis de packaging personnalisé, et back-office pour gérer produits/stock/devis/commandes.

## Stack

Next.js (App Router, TypeScript) + Supabase (Postgres, Auth, Storage), déployé sur Vercel. Service worker via Serwist pour le mode PWA installable.

## Mise en route

1. **Créer un projet Supabase** sur [supabase.com](https://supabase.com).
2. **Exécuter les migrations** dans l'éditeur SQL du dashboard Supabase, dans l'ordre : `supabase/migrations/0001_init_schema.sql`, `0002_rls_policies.sql`, `0003_seed_categories.sql`, `0004_storage_buckets.sql`.
3. **Créer le compte admin** : dans Supabase Auth, ajouter manuellement l'utilisateur (email de la gérante). La connexion admin se fait par lien magique (pas de mot de passe).
4. **Copier `.env.example` vers `.env.local`** et renseigner :
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER_1`, `NEXT_PUBLIC_WHATSAPP_NUMBER_2` (format international sans `+`)
5. **Installer et lancer** :
   ```bash
   npm install
   npm run dev
   ```

> Le service worker (Serwist) ne fonctionne pas avec Turbopack : `dev` et `build` utilisent `--webpack`.

## Structure

- `src/app/(site)` — pages publiques (accueil, catalogue, devis, panier)
- `src/app/admin` — back-office protégé (login en dehors du groupe `(dashboard)`, tout le reste dedans)
- `src/app/api` — routes pour la création de commandes/devis depuis le site public
- `src/lib/actions` — Server Actions pour le CRUD admin
- `supabase/migrations` — schéma SQL, policies RLS, buckets Storage

## Déploiement

Push sur GitHub puis import du repo sur Vercel. Renseigner les mêmes variables d'environnement que `.env.local` dans les Project Settings de Vercel.
