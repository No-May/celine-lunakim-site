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

## Préservation du référencement (Google Images & Pinterest)

Les images de Céline génèrent l'essentiel de son trafic. Pour ne rien perdre lors de la bascule du domaine vers Cloudflare Pages :

1. **Redirections 301 (_redirects)** : chaque ancienne URL WordPress d'image reprise (/wp-content/uploads/AAAA/MM/...) et chaque ancien slug d'article (avec et sans slash final) redirige en 301 vers sa nouvelle adresse. Google et Pinterest transfèrent ainsi l'autorité des épingles et des résultats Google Images.
2. **Sitemap images (sitemap.xml)** : toutes les pages et leurs images sont déclarées avec titre et légende, et référencées dans robots.txt. Après la bascule, soumettre le sitemap dans Google Search Console.
3. **Balises** : canonical, Open Graph (og:image pour Pinterest), textes alternatifs descriptifs et dimensions explicites sur chaque image.

### Récupérer 100 % des vues images
- Avant la bascule, exporter depuis **Google Search Console → Performances → Type de recherche : Image** (et depuis **Pinterest Analytics**) la liste des URLs d'images et de pages les plus vues.
- Pour chaque URL absente du _redirects : soit ajouter une ligne 301 (/wp-content/uploads/... /assets/img/....webp 301), soit créer un **miroir statique** au même chemin /wp-content/uploads/... avec l'image ré-encodée sans métadonnées (même pipeline Pillow), ce qui garde l'URL exacte des épingles Pinterest.
- Cloudflare Pages accepte jusqu'à 2 000 redirections statiques ; au-delà, utiliser le miroir statique ou les Bulk Redirects Cloudflare.
- Ne jamais réimporter le dossier uploads brut de l'ancien serveur : seulement des images vérifiées et ré-encodées.

## Import complet du blog (188 articles, 2017–2026)

- **188 articles statiques** générés dans \`blog/<slug>.html\` avec nettoyage HTML strict par liste blanche et index filtrable/paginé (\`blog/index.html\`).
- **1 988 images uniques** ré-encodées en WebP sans métadonnées dans \`assets/img/blog/\`.
- **\`_redirects\` (1 980 règles 301)** : respecte la limite Cloudflare Pages de 2 000 règles statiques (9 pages principales + 376 slugs des 188 articles avec et sans \`/\` + 1 595 images prioritaires dont les 188 images à la une). Pour les ~393 images de corps d'articles les plus anciennes au-delà de cette limite, utiliser Cloudflare Bulk Redirects ou un miroir statique si Google Search Console indique du trafic dessus.
