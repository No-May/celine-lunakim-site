# Céline Lunakim — Site vitrine Astro + TinaCMS

Site vitrine de **Céline Lunakim** (ateliers créatifs DIY et animations événementielles), migré vers **Astro** (pages HTML statiques) et **TinaCMS** (édition visuelle pour une personne non technique).

Le design, le SEO, les 188 articles de blog, les 1 988 images WebP et les 1 980 redirections 301 du site statique d’origine sont conservés.

La branche `main` d’origine (HTML statique) reste la sauvegarde. Ce travail vit sur une branche dédiée, via pull request.

## Ce que Céline peut modifier

Dans l’interface `/admin` :

- les textes, photos et boutons des 6 pages ;
- l’ordre des blocs (ajouter, supprimer, déplacer) ;
- les paramètres du site (e-mail, réseaux, menu, pied de page, logos clients) ;
- les articles du blog (titre, date, catégorie, résumé, image, texte).

Le contact public reste **uniquement** par e-mail (`mailto:`) et réseaux sociaux. Il n’y a **aucun formulaire**, aucune base de données et aucun traceur.

## Prérequis

- Node.js 22 ou plus
- Un dépôt GitHub
- Plus tard : un compte [TinaCloud](https://app.tina.io) (offre gratuite, 2 utilisateurs)

## Installation locale

```bash
npm install
cp .env.example .env
npm run dev
```

- Site : [http://localhost:4321/](http://localhost:4321/)
- Administration : [http://localhost:4321/admin/index.html](http://localhost:4321/admin/index.html)

En local, TinaCMS enregistre les modifications directement dans les fichiers `content/`.

## Build de production (sans compte TinaCloud)

```bash
npm run build
```

Cette commande :

1. compile le schéma TinaCMS en mode local (`--local --skip-cloud-checks`) ;
2. génère le site statique Astro ;
3. copie le résultat dans `dist-site/`.

Le build **réussit même si** `PUBLIC_TINA_CLIENT_ID` et `TINA_TOKEN` sont vides.

Quand le compte TinaCloud existera, le build cloud sera :

```bash
npm run build:cloud
```

## Variables d’environnement

Voir `.env.example`. Aucun secret n’est écrit dans le code.

| Variable | Rôle |
| --- | --- |
| `SITE_URL` | URL publique (`https://www.celine-lunakim.com`) |
| `ASTRO_BASE` | `/` sur le domaine principal ; `/celine-lunakim-site/` pour GitHub Pages |
| `PUBLIC_TINA_CLIENT_ID` | Identifiant public TinaCloud |
| `TINA_TOKEN` | Jeton TinaCloud (secret) |
| `TINA_BRANCH` | Branche Git éditée (`main` en production) |
| `DEPLOY_ADAPTER` | Optionnel : `cloudflare`, `node`, `static` |

## Transférer le dépôt vers le compte GitHub de Céline

1. Céline crée un compte GitHub (gratuit).
2. Dans le dépôt actuel : **Settings → Transfer ownership**, ou bien créer un nouveau dépôt sur son compte et y pousser le code.
3. Vérifier que la branche de production est `main`.
4. Inviter éventuellement la personne qui l’aide comme collaboratrice (TinaCloud gratuit = 2 utilisateurs).

Ne pas force-push sur l’ancienne `main` HTML : elle sert de sauvegarde tant que la migration n’est pas fusionnée.

## Brancher TinaCloud (0 € / mois, 2 utilisateurs)

1. Aller sur [https://app.tina.io](https://app.tina.io) et créer un compte.
2. **Create a project** → connecter le dépôt GitHub de Céline.
3. Choisir la branche `main`.
4. Récupérer :
   - **Client ID** → `PUBLIC_TINA_CLIENT_ID`
   - **Token** (lecture seule suffit pour le build ; un token de contenu est nécessaire pour enregistrer depuis `/admin`) → `TINA_TOKEN`
5. Coller ces valeurs :
   - en local dans `.env` ;
   - sur Cloudflare Pages : **Settings → Environment variables**.
6. Dans TinaCloud, l’URL du site doit être `https://www.celine-lunakim.com`.
7. Céline se connecte ensuite sur `https://www.celine-lunakim.com/admin/index.html`.

Tant que TinaCloud n’est pas branché, le site public fonctionne quand même. L’édition locale (`npm run dev`) fonctionne sans compte.

## Déployer sur Cloudflare Pages

Le site public est un ensemble de fichiers HTML/CSS/JS. Cloudflare Pages suffit.

1. [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → connecter le dépôt GitHub.
2. Réglages de build :
   - **Framework preset** : None
   - **Build command** : `npm run build`
   - **Build output directory** : `dist-site`
   - **Root directory** : `/`
   - Node.js : 22
3. Ajouter les variables d’environnement (quand TinaCloud existe) : `PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`, `TINA_BRANCH=main`, `SITE_URL=https://www.celine-lunakim.com`.
4. **Custom domains** → `www.celine-lunakim.com`.
5. Cloudflare applique automatiquement `dist-site/_headers` et `dist-site/_redirects`.

### Préserver le référencement

- `_redirects` : 1 980 redirections 301 (anciennes URL WordPress, slugs d’articles, images prioritaires).
- `sitemap.xml` : généré au build, avec les pages, les 188 articles et les images à la une (Google Image Sitemap).
- `robots.txt` pointe vers le sitemap.
- Après la bascule : soumettre `https://www.celine-lunakim.com/sitemap.xml` dans Google Search Console.

Cloudflare Pages accepte jusqu’à 2 000 redirections statiques. Au-delà, utiliser les Bulk Redirects Cloudflare.

## GitHub Pages (optionnel, désactivé)

Le workflow `.github/workflows/deploy-pages.yml` **ne s’exécute pas** tant que la variable de dépôt `ENABLE_GITHUB_PAGES` n’est pas `true`.

Cloudflare Pages reste le déploiement principal. GitHub Pages servirait une copie sous `/celine-lunakim-site/` grâce à `ASTRO_BASE`.

## Mini-guide pour Céline

### Se connecter

1. Ouvrir `https://www.celine-lunakim.com/admin/index.html` (ou `/admin/index.html` en local).
2. Se connecter avec le compte TinaCloud.

### Modifier un texte

1. Dans la liste, ouvrir **Pages principales**.
2. Cliquer la page (exemple : Accueil).
3. Cliquer le texte dans l’aperçu, ou ouvrir le bloc dans la colonne de droite.
4. Modifier le texte.
5. Cliquer **Save**.

### Changer une image

1. Ouvrir la page ou l’article.
2. Cliquer le champ **Photo** / **Image à la une**.
3. Choisir une image existante, ou téléverser une nouvelle photo.
4. Les nouvelles images vont dans `public/assets/img/uploads`.
5. Enregistrer.

### Déplacer un bloc

1. Ouvrir la page.
2. Dans **Blocs de la page**, attraper un bloc et le faire glisser plus haut ou plus bas.
3. Pour ajouter un bloc : bouton d’ajout, puis choisir par exemple « Grille de cartes » ou « Appel à l’action ».
4. Enregistrer.

### Publier un article de blog

1. Ouvrir **Articles du blog**.
2. **Create new** (ou ouvrir un article existant).
3. Remplir le titre, la date, la catégorie, le résumé, l’image et le texte.
4. Enregistrer. TinaCloud envoie la modification sur GitHub, puis Cloudflare reconstruit le site en une ou deux minutes.

## Choix techniques

- **Astro** `output: 'static'` : le site public est du HTML pré-généré, comme l’ancien site.
- **`@tinacms/astro`** : édition visuelle **sans React dans les pages publiques**.
- Une route serveur unique (`/tina-island/...`) sert uniquement à rafraîchir l’aperçu pendant l’édition. Elle n’est pas nécessaire pour visiter le site.
- En production statique, chaque page éditable contient un petit script inline. Il ne s’active **que** si la page est ouverte dans l’iframe de `/admin`. Il est autorisé dans la CSP par empreinte SHA-256, sans `'unsafe-inline'` sur les pages publiques.
- `X-Frame-Options: SAMEORIGIN` et `frame-ancestors 'self'` permettent à `/admin` d’afficher le site dans son cadre de prévisualisation (même origine).
- L’admin `/admin` a une CSP plus large, documentée dans `public/_headers`, parce que TinaCMS en a besoin pour fonctionner et parler à TinaCloud.

## Sécurité

- HTTPS + HSTS preload
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restrictive
- CSP pages publiques : `'self'` + hash du bootstrap Tina, pas de CDN tiers
- Polices auto-hébergées
- Aucun formulaire public, aucun backend, aucun cookie de tracking
