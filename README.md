# La Petite Pygmée

Web app du restaurant **La Petite Pygmée** — cuisine camerounaise traditionnelle,
quartier Mokolo, Bertoua.

## Stack

React + Vite, Tailwind CSS v4, react-i18next (FR/EN), Supabase (menu, plat du jour,
espace admin), déploiement automatique vers Hostinger via GitHub Actions.

## Démarrer en local

```bash
npm install
npm run dev
```

Sans configuration Supabase (`.env` absent), le site fonctionne avec les données de
démonstration situées dans `src/data/dishes.js`.

## Configurer Supabase

1. Créez un projet sur [supabase.com](https://supabase.com).
2. Exécutez `supabase/schema.sql` dans l'éditeur SQL du projet.
3. Copiez `.env.example` vers `.env` et renseignez `VITE_SUPABASE_URL` et
   `VITE_SUPABASE_ANON_KEY`.
4. Activez Supabase Auth (email/mot de passe) pour protéger la future interface
   d'administration du menu et du plat du jour.

## Photos des plats

Déposez les photos dans `public/images/` puis renseignez le champ `image_url` du plat
correspondant dans Supabase (ou dans `src/data/dishes.js` en mode démo). Sans photo,
une icône de catégorie s'affiche à la place.

## Déploiement (GitHub Actions → Hostinger)

Le workflow `.github/workflows/deploy.yml` construit le site et le publie dans
`/public_html/` sur Hostinger via FTP à chaque push sur `main`.

Secrets GitHub requis (Settings → Secrets and variables → Actions) :

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `HOSTINGER_FTP_SERVER`
- `HOSTINGER_FTP_USERNAME`
- `HOSTINGER_FTP_PASSWORD`

## Structure

```
le-petit-pygmee/
├── .github/workflows/deploy.yml
├── public/images/
├── src/
│   ├── assets/icons/      # logo vectorisé + icônes SVG
│   ├── components/
│   ├── context/           # panier de commande
│   ├── data/               # données de démonstration (fallback sans Supabase)
│   ├── locales/fr, locales/en
│   ├── pages/
│   └── lib/                # supabaseClient, i18n, whatsapp, useMenu
├── supabase/schema.sql
└── .env.example
```
