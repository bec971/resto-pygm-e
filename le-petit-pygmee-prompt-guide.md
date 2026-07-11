# Le Petit Pygmée — Prompt Maître & Guide de Réalisation Pas à Pas

> Restaurant de cuisine camerounaise traditionnelle — Quartier Mokolo, Bertoua, Cameroun
> Ce document contient (1) le **prompt complet** à donner à Claude pour générer la web app, et (2) le **guide pas à pas** pour construire, déployer et maintenir le site avec Git, GitHub, GitHub Actions, Supabase et Hostinger.

---

## PARTIE 1 — PROMPT MAÎTRE POUR CLAUDE

*(Copiez-collez ce bloc tel quel dans Claude ou Claude Code au démarrage du projet)*

```
Tu es chargé de concevoir une web app professionnelle pour un restaurant.

## IDENTITÉ
- Nom du restaurant : "Le Petit Pygmée"
- Type : restaurant de cuisine camerounaise traditionnelle
- Localisation : Quartier Mokolo, Bertoua, Région de l'Est, Cameroun
- WhatsApp principal (commandes/réservations) : +237 659502036
- WhatsApp secondaire : +237 697420936 (à confirmer/corriger — longueur inhabituelle)
- Aucune icône emoji nulle part dans l'interface. Uniquement des icônes SVG dessinées
  à la main (traits fins, style linéaire premium, cohérent sur tout le site).
- Aucun texte ni élément ne doit sembler "template générique" : le site doit avoir
  une identité visuelle forte et sur mesure.

## POSITIONNEMENT VISUEL / LOGO
- Ambiance générale : PREMIUM, chaleureuse, authentique et africaine contemporaine.
- Palette principale (dominante sur tout le site) :
  - Jaune or vif (couleur signature, à utiliser largement) : #F2C230 (base) à #D4A017 (dégradé or possible)
  - Blanc / blanc cassé en fond (dominant) : #FFFFFF / #FAF8F3
- Palette secondaire (dérivée du logo officiel du restaurant fourni par le client, à
  utiliser avec parcimonie pour les accents, icônes, bordures, motifs et le texte de
  contraste — jamais en fond dominant) :
  - Brun expresso très sombre (marmite, contours, typographie du nom) : #2B1A12
  - Terracotta / orange brûlé (flamme, anneau extérieur, motifs du bol) : #C1631F
  - Vert forêt (feuilles de bananier, bandes du foulard) : #3F6B35
  - Moutarde doré (motifs du foulard, petits détails) : #D9A441
  - Ces teintes doivent apparaître de façon ponctuelle : liserés, motifs géométriques
    discrets inspirés du foulard du logo, icônes de catégories de menu, séparateurs —
    afin de créer un lien visuel cohérent avec le logo sans jamais concurrencer le
    jaune vif et le blanc qui restent la signature visuelle principale du site.
- Typographie : une police serif élégante pour les titres (ex. style "Playfair Display"
  ou équivalent) évoquant le raffinement, associée à une sans-serif lisible et moderne
  pour le corps de texte (ex. style "Inter" ou "Manrope").
- Logo : le client fournit un logo officiel déjà illustré (fichier `logo.png`, à placer
  dans `public/images/logo.png`), représentant un cercle formé de deux anneaux (brun
  expresso et terracotta) autour d'une marmite traditionnelle fumante, d'une feuille de
  bananier stylisée et d'une silhouette de femme au foulard traditionnel motif tissé,
  surmontant le nom du restaurant en typographie serif épaisse et la mention
  "Restaurant — Les saveurs authentiques du Cameroun".
  - Ce PNG sert de **référence visuelle et de source de la palette secondaire** (voir
    section couleurs ci-dessus), mais n'est pas nécessairement le fichier final utilisé
    dans l'interface : produire en plus une **version SVG vectorisée propre** du même
    logo (traits nets, fidèle à la composition originale : anneaux, marmite, feuille,
    silhouette, typographie), afin qu'il reste net à toutes les tailles (favicon, header,
    réseaux sociaux, impressions).
  - Prévoir une version horizontale complète (pour le header desktop), une version
    compacte carrée/circulaire (favicon, réseaux sociaux, header mobile), et une version
    monochrome (blanc ou noir) utilisable sur fonds foncés ou jaune vif intense.
  - Vérifier la cohérence du nom affiché sur le logo avec le nom officiel du restaurant
    utilisé dans tout le reste du site avant intégration finale.
- Toutes les icônes fonctionnelles (téléphone, WhatsApp, panier, langue, localisation,
  horloge, etc.) doivent être des SVG dessinés dans le même style linéaire, épaisseur
  de trait cohérente (1.5–2px), couleur or ou noir selon le contexte.

## LANGUES
- Site strictement BILINGUE : Français (langue par défaut) et Anglais (langue secondaire).
- Un sélecteur de langue visible en permanence (header), sous forme d'un petit composant
  avec icône SVG "globe", permettant de basculer FR ⇄ EN à tout moment, sans recharger
  la page si possible.
- Toutes les données dynamiques (plats, descriptions, messages système, boutons,
  formulaires) doivent exister dans les deux langues via un système d'internationalisation
  (i18n) structuré — pas de texte codé en dur dans les composants.
- La langue choisie par le visiteur doit être mémorisée (stockage local) pour ses
  prochaines visites.

## STRUCTURE DU SITE / PAGES
1. **Accueil** — Grand visuel d'ambiance, accroche, présentation courte du restaurant,
   mise en avant du "Plat du jour", boutons d'action rapide (Commander / Réserver via
   WhatsApp), localisation résumée (Mokolo, Bertoua).
2. **Menu** — Catalogue complet des plats organisé par catégories (Sauces & Accompagnements,
   Viandes & Grillades, Fufu & Féculents, Boissons, etc.), avec pour chaque plat : nom
   (FR/EN), description courte, prix, photo (dossier `images/`), bouton "Commander ce plat"
   qui ouvre WhatsApp avec un message pré-rempli.
3. **Plat du jour** — Section/section dédiée mise à jour régulièrement (idéalement pilotée
   depuis Supabase par un espace admin) affichant le ou les plats du jour avec disponibilité.
4. **Réserver une table** — Formulaire simple (nom, date, heure, nombre de personnes,
   remarques) qui génère un message WhatsApp pré-rempli envoyé au numéro principal.
5. **Commander** — Sélection de plats (mini panier côté client, sans paiement en ligne)
   qui compile la commande en un message WhatsApp structuré et lisible.
6. **À propos** — Histoire du restaurant, valeurs, engagement pour la cuisine traditionnelle
   camerounaise, ambiance du lieu.
7. **Contact & Localisation** — Adresse (Quartier Mokolo, Bertoua), les deux numéros
   WhatsApp cliquables, horaires d'ouverture, carte (Google Maps ou OpenStreetMap embed).
8. **Footer** — Logo, liens rapides, réseaux sociaux (icônes SVG), numéros de contact,
   mention légale simple, sélecteur de langue redondant.

## PLATS À INTÉGRER (menu de base, en FR et EN)
Eru, Okok, Koko, Koki, Ndolé, Kati Kati (poulet), Fufu de maïs, Ragoût, et prévoir une
structure de données extensible pour en ajouter facilement d'autres (Achu, Poisson braisé,
Beignets haricots-bouillie, jus locaux : bissap, gingembre, etc.).

## FONCTIONNALITÉS CLÉS
- Commande et réservation exclusivement via lien WhatsApp (`https://wa.me/237659502036?text=...`),
  message pré-rempli et encodé proprement (URL-encode), généré dynamiquement selon les
  plats sélectionnés / les infos de réservation, et adapté à la langue active.
- Numéro secondaire affiché comme alternative (bouton "Appeler / WhatsApp secondaire").
- Menu du jour éditable depuis un espace d'administration protégé (authentification
  Supabase), sans toucher au code.
- Toutes les images du site proviennent du dossier `images/` du dépôt (pas d'images
  externes hotlinkées), avec `alt` text bilingue pour l'accessibilité.
- Site responsive (mobile-first, la majorité des clients consulteront depuis un téléphone).
- Performance et SEO de base (balises meta FR/EN, sitemap, favicon basé sur le logo SVG).

## STACK TECHNIQUE IMPOSÉE
- Frontend : React + Vite (ou Next.js si tu juges plus pertinent pour le SEO bilingue),
  TailwindCSS pour le design system, react-i18next (ou équivalent) pour le bilinguisme.
- Backend/Données : Supabase (Postgres) pour stocker les plats, catégories, plat(s) du
  jour, et Supabase Auth pour protéger l'espace d'administration.
- Contrôle de version : Git + dépôt GitHub.
- CI/CD : GitHub Actions (build + tests + déploiement automatique vers Hostinger à
  chaque push sur la branche `main`).
- Hébergement : Hostinger, sur un nom de domaine dédié.

## ARBORESCENCE ATTENDUE
```
le-petit-pygmee/
├── .github/workflows/deploy.yml
├── public/
│   └── images/            <-- toutes les images du site
├── src/
│   ├── assets/icons/      <-- SVG des icônes et du logo
│   ├── components/
│   ├── locales/
│   │   ├── fr/translation.json
│   │   └── en/translation.json
│   ├── pages/
│   ├── lib/supabaseClient.js
│   └── App.jsx
├── .env.example
├── package.json
└── README.md
```

Génère le projet en respectant strictement ces consignes, en commençant par la structure
de fichiers, puis le design system (couleurs/typos en variables Tailwind), puis le logo
et les icônes SVG, puis les composants de pages, puis l'intégration i18n, puis l'intégration
Supabase, en expliquant chaque étape avant de l'exécuter.
```

---

## PARTIE 2 — GUIDE PAS À PAS

### Étape 0 — Prérequis
- Compte GitHub créé.
- Compte Supabase créé (gratuit pour démarrer).
- Compte Hostinger avec hébergement + nom de domaine actif.
- Node.js (version LTS) et Git installés sur votre machine.
- Accès à Claude (claude.ai ou Claude Code) pour la génération assistée du code.

### Étape 1 — Initialiser le dépôt Git et GitHub
```bash
mkdir le-petit-pygmee && cd le-petit-pygmee
git init
git branch -M main
```
- Créez un dépôt vide sur GitHub nommé `le-petit-pygmee` (sans README auto-généré).
- Reliez-le :
```bash
git remote add origin https://github.com/<votre-utilisateur>/le-petit-pygmee.git
```
- **Règle à suivre pour tout le projet** : après **chaque** modification ou ajustement
  (même petit), faites :
```bash
git add .
git commit -m "Description claire du changement"
git push origin main
```

### Étape 2 — Générer le squelette du projet avec Claude
- Ouvrez Claude Code (ou Claude.ai) dans le dossier du projet.
- Collez le **Prompt Maître** de la Partie 1.
- Demandez à Claude de créer le projet Vite + React + Tailwind, puis validez chaque
  bloc de code proposé avant de l'accepter.
- Une fois le squelette généré :
```bash
npm install
npm run dev
```
- Vérifiez que le site tourne en local, puis commit/push (voir règle Étape 1).

### Étape 3 — Mettre en place le design system (logo, couleurs, icônes)
- Placez le logo fourni dans `public/images/logo.png`, puis demandez à Claude de produire
  sa version SVG vectorisée (`src/assets/icons/logo.svg`, + variante compacte et variante
  monochrome), ainsi que les icônes fonctionnelles (WhatsApp, téléphone, panier, langue,
  localisation, horloge) dans `src/assets/icons/`, dans le même esprit graphique.
- Configurez les couleurs dans `tailwind.config.js` (jaune + blanc en principal, palette
  du logo en secondaire) :
```js
theme: {
  extend: {
    colors: {
      // Couleurs principales — dominantes sur tout le site
      gold: { DEFAULT: "#F2C230", dark: "#D4A017" },
      ivory: "#FAF8F3",
      // Couleurs secondaires — issues du logo, usage ponctuel uniquement
      espresso: "#2B1A12",
      terracotta: "#C1631F",
      forest: "#3F6B35",
      mustard: "#D9A441",
    },
  },
}
```
- Placez toutes les photos de plats dans `public/images/` (noms clairs : `ndole.jpg`,
  `eru.jpg`, `koki.jpg`, etc.).
- Commit/push.

### Étape 4 — Internationalisation FR/EN
- Installer `react-i18next` :
```bash
npm install react-i18next i18next
```
- Créez `src/locales/fr/translation.json` et `src/locales/en/translation.json` avec
  toutes les clés de texte (menu, boutons, formulaires).
- Configurez le français comme langue par défaut (`fallbackLng: "fr"`), avec bascule
  possible via le sélecteur de langue et mémorisation dans le `localStorage`.
- Commit/push.

### Étape 5 — Intégration WhatsApp
- Créez une fonction utilitaire qui construit les liens `wa.me` :
```js
function buildWhatsAppLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
// Exemple commande :
buildWhatsAppLink("237659502036", "Bonjour, je souhaite commander : 1x Ndolé, 1x Kati Kati");
```
- Numéro principal pour commandes/réservations : `237659502036`
- Numéro secondaire (à vérifier) : `237697420936`
- Testez les deux numéros avant mise en production.
- Commit/push.

### Étape 6 — Créer la base de données Supabase
- Dans le tableau de bord Supabase, créez un nouveau projet.
- Dans l'éditeur SQL, créez les tables de base :
```sql
create table categories (
  id uuid primary key default gen_random_uuid(),
  name_fr text not null,
  name_en text not null,
  ordre int default 0
);

create table dishes (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id),
  name_fr text not null,
  name_en text not null,
  description_fr text,
  description_en text,
  prix numeric not null,
  image_url text,
  est_plat_du_jour boolean default false,
  disponible boolean default true,
  created_at timestamp default now()
);
```
- Activez Supabase Auth (email/mot de passe) pour l'espace admin qui gère le "plat du
  jour" et la disponibilité des plats.
- Notez votre `SUPABASE_URL` et `SUPABASE_ANON_KEY`.

### Étape 7 — Connecter Supabase au frontend
```bash
npm install @supabase/supabase-js
```
- Créez `src/lib/supabaseClient.js` :
```js
import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```
- Créez un fichier `.env` (non commité) et `.env.example` (commité, sans les vraies clés) :
```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxxxxxxx
```
- Ajoutez `.env` à `.gitignore`.
- Branchez les composants Menu / Plat du jour sur les requêtes Supabase.
- Commit/push.

### Étape 8 — Discipline Git tout au long du projet
Pour chaque fonctionnalité ajoutée (page, composant, correction de style, traduction) :
```bash
git add .
git commit -m "feat: ajout de la page Réservation"
git push origin main
```
Utilisez des préfixes clairs : `feat:`, `fix:`, `style:`, `docs:`, `chore:`.

### Étape 9 — CI/CD avec GitHub Actions
- Créez `.github/workflows/deploy.yml` :
```yaml
name: Déploiement Le Petit Pygmée

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Récupération du code
        uses: actions/checkout@v4

      - name: Installer Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Installer les dépendances
        run: npm ci

      - name: Construire le site
        run: npm run build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}

      - name: Déployer sur Hostinger via FTP
        uses: SamKirkland/FTP-Deploy-Action@v4.3.5
        with:
          server: ${{ secrets.HOSTINGER_FTP_SERVER }}
          username: ${{ secrets.HOSTINGER_FTP_USERNAME }}
          password: ${{ secrets.HOSTINGER_FTP_PASSWORD }}
          local-dir: ./dist/
          server-dir: /public_html/
```
- Dans GitHub → Settings → Secrets and variables → Actions, ajoutez :
  `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `HOSTINGER_FTP_SERVER`,
  `HOSTINGER_FTP_USERNAME`, `HOSTINGER_FTP_PASSWORD` (identifiants FTP trouvés dans
  Hostinger hPanel → Fichiers → Comptes FTP).
- Commit/push : chaque push sur `main` déploiera automatiquement le site.

### Étape 10 — Configurer Hostinger et le nom de domaine
- Dans hPanel Hostinger, pointez le domaine choisi vers l'hébergement (DNS déjà géré
  si le domaine est acheté chez Hostinger, sinon configurez les enregistrements A/CNAME
  chez votre registrar vers les serveurs Hostinger).
- Activez le certificat SSL gratuit (Let's Encrypt) pour le HTTPS.
- Vérifiez que le dossier `public_html` reçoit bien le contenu de `dist/` après le
  premier déploiement automatique.

### Étape 11 — Recette et tests finaux
- Testez sur mobile et desktop : navigation, bascule FR/EN, liens WhatsApp (commande et
  réservation), affichage des images, chargement du plat du jour depuis Supabase.
- Vérifiez l'accessibilité (contraste du jaune or sur blanc, tailles de police, alt text).
- Vérifiez les balises meta (titre, description) en français et anglais.

### Étape 12 — Lancement et maintenance
- Une fois validé, communiquez le nom de domaine.
- Pour toute mise à jour future (nouveaux plats, nouvelles photos) :
  1. Modifiez le contenu (code ou via l'espace admin Supabase pour le plat du jour).
  2. `git add . && git commit -m "..." && git push origin main`.
  3. GitHub Actions déploie automatiquement — aucune action manuelle sur Hostinger requise.

---

## Récapitulatif des informations clés
| Élément | Valeur |
|---|---|
| Nom | Le Petit Pygmée |
| Localisation | Quartier Mokolo, Bertoua, Cameroun |
| WhatsApp principal | +237 659502036 |
| WhatsApp secondaire | +237 697420936 *(à vérifier — 10 chiffres, format inhabituel)* |
| Langue par défaut | Français |
| Langue secondaire | Anglais |
| Couleurs principales | Jaune or vif (#F2C230) + Blanc (#FAF8F3) |
| Couleurs secondaires | Brun expresso, terracotta, vert forêt, moutarde (issues du logo fourni) |
| Logo | Fourni par le client (`logo.png`) — à vectoriser en SVG fidèle |
| Icônes | SVG uniquement, aucun emoji |
| Stack | React/Vite + Tailwind + Supabase + GitHub Actions + Hostinger |
