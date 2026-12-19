# Céline Lunakim — Site vitrine statique sécurisé

Refonte 100 % statique, moderne et responsive du site vitrine de **Céline Lunakim** (ateliers créatifs DIY, animations événementielles et décoration sur-mesure sur Lyon et toute la France).

## Architecture

- **100 % statique** : HTML5, CSS3 moderne et JavaScript vanilla minimal (aucun backend, aucune base de données, aucun framework tiers ni dépendance npm).
- **Polices auto-hébergées** : `Cormorant Garamond` et `Plus Jakarta Sans` servies localement en `.woff2` dans `assets/fonts/` (zéro appel CDN tiers).
- **Médias optimisés** : photos ré-encodées en WebP sans métadonnées (EXIF/XMP/ICC supprimées) et redimensionnées pour un chargement rapide.
- **Blog statique** : index dédié (`blog/index.html`) et pages d'articles autonomes (`blog/*.html`).
- **Contact sans formulaire** : prise de contact directe par `mailto:` et réseaux sociaux officiels (aucune collecte ni stockage de données).
- **Chemins relatifs** : compatible à la fois sur un sous-chemin GitHub Pages et sur un domaine racine Cloudflare Pages.

## Sécurité

Le fichier `_headers` configure automatiquement les en-têtes HTTP recommandés sur Cloudflare Pages :

- `Content-Security-Policy` stricte en `'self'` sans `'unsafe-inline'` ni `'unsafe-eval'` (`form-action 'none'`, `frame-ancestors 'none'`, `object-src 'none'`)
- `Strict-Transport-Security` (HSTS avec `includeSubDomains` et `preload`)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restrictive

## Déploiement sur Cloudflare Pages

1. Connecter ce dépôt GitHub dans **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Configurer le projet :
   - **Production branch** : `main`
   - **Build command** : *(laisser vide)*
   - **Build output directory** : `/`
3. Associer le nom de domaine personnalisé (`www.celine-lunakim.com`) dans **Custom domains** : Cloudflare active automatiquement TLS/HTTPS et applique le fichier `_headers`.

## Prévisualisation locale

```bash
python3 -m http.server 8080
```
