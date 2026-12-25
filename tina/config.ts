import { defineConfig, type Template } from "tinacms";

const branch =
  process.env.TINA_BRANCH ||
  process.env.GITHUB_BRANCH ||
  process.env.CF_PAGES_BRANCH ||
  process.env.HEAD ||
  "main";

const cropOptions = [
  { value: "img-center", label: "Centré" },
  { value: "img-portrait", label: "Portrait (haut)" },
  { value: "img-crown", label: "Couronne (EVJF)" },
  { value: "img-bottom", label: "Bas de l'image" },
  { value: "img-top", label: "Haut de l'image" },
];

const imageFields = [
  {
    type: "image" as const,
    name: "image",
    label: "Photo",
    description: "Cliquez pour choisir une image déjà présente, ou téléversez-en une nouvelle.",
  },
  {
    type: "string" as const,
    name: "imageAlt",
    label: "Description de la photo",
    description: "Texte lu par Google et les lecteurs d'écran. Décrivez simplement ce que l'on voit.",
  },
  {
    type: "string" as const,
    name: "imageCrop",
    label: "Cadrage de la photo",
    options: cropOptions,
  },
];

const heroHome: Template = {
  name: "heroHome",
  label: "Bannière d'accueil",
  ui: {
    previewSrc: "/assets/img/hero-atelier-floral.webp",
  },
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "titleBefore", label: "Titre — début" },
    { type: "string", name: "titleEm", label: "Titre — mot en italique doré" },
    { type: "string", name: "titleAfter", label: "Titre — fin" },
    { type: "string", name: "pillars", label: "Ligne des publics (particuliers, entreprises…)" },
    { type: "string", name: "text", label: "Texte d'introduction", ui: { component: "textarea" } },
    ...imageFields,
    { type: "string", name: "primaryCtaLabel", label: "Bouton principal — texte" },
    { type: "string", name: "primaryCtaHref", label: "Bouton principal — lien (ex. contact.html)" },
    { type: "string", name: "secondaryCtaLabel", label: "Bouton secondaire — texte" },
    { type: "string", name: "secondaryCtaHref", label: "Bouton secondaire — lien" },
  ],
};

const pageHeader: Template = {
  name: "pageHeader",
  label: "En-tête de page",
  fields: [
    { type: "string", name: "breadcrumb", label: "Nom dans le fil d'Ariane" },
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre de la page" },
    { type: "string", name: "lead", label: "Texte d'introduction", ui: { component: "textarea" } },
  ],
};

const clients: Template = {
  name: "clients",
  label: "Mosaïque « Ils nous ont fait confiance »",
  fields: [
    {
      type: "string",
      name: "note",
      label: "Information",
      description:
        "Le titre et l'image de cette mosaïque se modifient dans « Paramètres du site ». Ce bloc sert uniquement à l'afficher ici.",
      ui: { component: "textarea" },
    },
  ],
};

const cardGrid: Template = {
  name: "cardGrid",
  label: "Grille de cartes / services",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre de la section" },
    { type: "string", name: "lead", label: "Texte d'introduction", ui: { component: "textarea" } },
    {
      type: "string",
      name: "layout",
      label: "Style d'affichage",
      options: [
        { value: "services", label: "Cartes services (accueil, EVJF, entreprises…)" },
        { value: "workshops", label: "Cartes ateliers (page Ateliers créatifs)" },
      ],
    },
    { type: "boolean", name: "centered", label: "Centrer le titre" },
    { type: "boolean", name: "altBackground", label: "Fond légèrement plus foncé" },
    {
      type: "object",
      name: "cards",
      label: "Cartes",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || "Carte" }),
      },
      fields: [
        { type: "string", name: "tag", label: "Petit label doré" },
        { type: "string", name: "title", label: "Titre de la carte" },
        { type: "string", name: "description", label: "Texte", ui: { component: "textarea" } },
        ...imageFields,
        { type: "string", name: "items", label: "Liste à puces", list: true },
        { type: "string", name: "chips", label: "Pastilles (page ateliers)", list: true },
        {
          type: "object",
          name: "links",
          label: "Liens en bas de carte",
          list: true,
          ui: { itemProps: (item) => ({ label: item?.label || "Lien" }) },
          fields: [
            { type: "string", name: "label", label: "Texte du lien" },
            { type: "string", name: "href", label: "Adresse (ex. ateliers-creatifs.html)" },
          ],
        },
      ],
    },
    { type: "string", name: "footerCtaLabel", label: "Bouton sous la grille — texte (optionnel)" },
    { type: "string", name: "footerCtaHref", label: "Bouton sous la grille — lien (optionnel)" },
  ],
};

const processBlock: Template = {
  name: "process",
  label: "Déroulé en étapes",
  fields: [
    { type: "string", name: "ariaLabel", label: "Description accessibilité (invisible)" },
    {
      type: "object",
      name: "steps",
      label: "Étapes",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Étape" }) },
      fields: [
        { type: "string", name: "num", label: "Numéro (01, 02…)" },
        { type: "string", name: "title", label: "Titre" },
        { type: "string", name: "text", label: "Texte", ui: { component: "textarea" } },
      ],
    },
  ],
};

const portfolio: Template = {
  name: "portfolio",
  label: "Galerie portfolio",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    { type: "string", name: "lead", label: "Texte d'introduction", ui: { component: "textarea" } },
    {
      type: "object",
      name: "items",
      label: "Photos",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Réalisation" }) },
      fields: [
        {
          type: "string",
          name: "category",
          label: "Catégorie du filtre",
          options: [
            { value: "vegetal", label: "Végétal & DIY" },
            { value: "floral", label: "EVJF & Floral" },
            { value: "deco", label: "Décoration" },
          ],
        },
        { type: "string", name: "categoryLabel", label: "Nom de catégorie affiché" },
        { type: "string", name: "title", label: "Titre sous la photo" },
        { type: "string", name: "lightboxTitle", label: "Titre dans la grande vue" },
        { type: "string", name: "lightboxSubtitle", label: "Sous-titre dans la grande vue" },
        ...imageFields,
      ],
    },
  ],
};

const about: Template = {
  name: "about",
  label: "Section À propos / texte + photo",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    ...imageFields,
    { type: "string", name: "paragraphs", label: "Paragraphes", list: true, ui: { component: "textarea" } },
    {
      type: "object",
      name: "stats",
      label: "Chiffres clés",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.value || "Chiffre" }) },
      fields: [
        { type: "string", name: "value", label: "Chiffre" },
        { type: "string", name: "label", label: "Légende" },
      ],
    },
    { type: "string", name: "ctaLabel", label: "Bouton — texte" },
    { type: "string", name: "ctaHref", label: "Bouton — lien" },
    { type: "boolean", name: "ctaMailto", label: "Le bouton ouvre un e-mail de demande de devis" },
    { type: "boolean", name: "altBackground", label: "Fond légèrement plus foncé" },
  ],
};

const blogPreview: Template = {
  name: "blogPreview",
  label: "Aperçu du blog",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    { type: "string", name: "lead", label: "Texte d'introduction", ui: { component: "textarea" } },
    { type: "string", name: "ctaLabel", label: "Bouton vers le blog — texte" },
    {
      type: "object",
      name: "posts",
      label: "Articles mis en avant",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.slug || "Article" }) },
      fields: [
        {
          type: "string",
          name: "slug",
          label: "Nom de fichier de l'article (sans .md)",
          description: "Exemple : evenement-a-feyzin-marche-aux-plantes-atelier-creation-de-terrarium",
        },
        { type: "string", name: "excerpt", label: "Résumé affiché", ui: { component: "textarea" } },
        ...imageFields,
      ],
    },
  ],
};

const cta: Template = {
  name: "cta",
  label: "Appel à l'action / coordonnées",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    { type: "string", name: "lead", label: "Texte", ui: { component: "textarea" } },
    { type: "string", name: "primaryCtaLabel", label: "Bouton principal — texte" },
    { type: "boolean", name: "primaryCtaMailto", label: "Le bouton principal ouvre un e-mail de devis" },
    { type: "string", name: "primaryCtaHref", label: "Bouton principal — lien (si ce n'est pas un e-mail)" },
    { type: "string", name: "secondaryCtaLabel", label: "Bouton secondaire — texte" },
    { type: "string", name: "secondaryCtaHref", label: "Bouton secondaire — lien" },
    { type: "boolean", name: "secondaryCtaExternal", label: "Le bouton secondaire ouvre un autre site" },
    { type: "string", name: "checklistTitle", label: "Titre de la liste à droite" },
    { type: "string", name: "checklistItems", label: "Éléments de la liste", list: true },
    { type: "boolean", name: "showSocials", label: "Afficher les 4 icônes (YouTube, Pinterest, Instagram, e-mail)" },
    { type: "string", name: "emailNote", label: "Texte avant l'adresse e-mail" },
    { type: "string", name: "zoneNote", label: "Texte de zone d'intervention" },
  ],
};

const richText: Template = {
  name: "richText",
  label: "Bloc texte / image libre",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    { type: "rich-text", name: "body", label: "Texte libre" },
    ...imageFields,
    { type: "boolean", name: "altBackground", label: "Fond légèrement plus foncé" },
  ],
};

export default defineConfig({
  branch,
  clientId: process.env.PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "assets/img/uploads",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "site",
        label: "Paramètres du site",
        path: "content",
        format: "json",
        match: { include: "site" },
        ui: {
          allowedActions: { create: false, delete: false },
          global: true,
        },
        fields: [
          { type: "string", name: "site_name", label: "Nom du site", isTitle: true, required: true },
          { type: "string", name: "site_url", label: "Adresse du site (https://…)" },
          { type: "string", name: "email", label: "E-mail de contact" },
          { type: "string", name: "zone", label: "Zone d'intervention" },
          { type: "string", name: "devisButtonLabel", label: "Texte du bouton devis" },
          { type: "string", name: "devis_mailto_subject", label: "Objet de l'e-mail de devis" },
          {
            type: "string",
            name: "devis_mailto_body",
            label: "Message pré-rempli de l'e-mail de devis",
            ui: { component: "textarea" },
          },
          { type: "string", name: "youtube_url", label: "Lien YouTube" },
          { type: "string", name: "pinterest_url", label: "Lien Pinterest" },
          { type: "string", name: "instagram_url", label: "Lien Instagram" },
          { type: "image", name: "logo", label: "Logo (en-tête)" },
          { type: "string", name: "logoAlt", label: "Description du logo" },
          { type: "image", name: "logoFooter", label: "Logo (pied de page)" },
          { type: "string", name: "navAccueil", label: "Menu — Accueil" },
          { type: "string", name: "navAteliers", label: "Menu — Ateliers créatifs" },
          { type: "string", name: "navEvjf", label: "Menu — Evjf & baby shower" },
          { type: "string", name: "navEntreprises", label: "Menu — Entreprises" },
          { type: "string", name: "navCollectivites", label: "Menu — Collectivités" },
          { type: "string", name: "navBlog", label: "Menu — Blog" },
          { type: "string", name: "navContact", label: "Menu — Contact" },
          { type: "string", name: "navBlogFooter", label: "Pied de page — lien Blog" },
          { type: "string", name: "footer_description", label: "Pied de page — texte", ui: { component: "textarea" } },
          { type: "string", name: "footer_copyright", label: "Pied de page — copyright" },
          { type: "string", name: "footer_note", label: "Pied de page — petite note" },
          { type: "string", name: "clients_title", label: "Titre « Ils nous ont fait confiance »" },
          { type: "image", name: "clients_image", label: "Image des logos clients" },
          {
            type: "string",
            name: "clients_image_alt",
            label: "Description de l'image des logos",
            ui: { component: "textarea" },
          },
          { type: "string", name: "blogIndexEyebrow", label: "Blog — petite ligne d'en-tête" },
          { type: "string", name: "blogIndexTitle", label: "Blog — titre de la page" },
          { type: "string", name: "blogIndexLead", label: "Blog — texte d'introduction", ui: { component: "textarea" } },
          { type: "string", name: "blogIndexSeoTitle", label: "Blog — titre Google" },
          {
            type: "string",
            name: "blogIndexSeoDescription",
            label: "Blog — description Google",
            ui: { component: "textarea" },
          },
        ],
      },
      {
        name: "page",
        label: "Pages principales",
        path: "content/pages",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
          router: ({ document }) =>
            document._sys.filename === "accueil" ? "/" : `/${document._sys.filename}.html`,
        },
        fields: [
          {
            type: "object",
            name: "seo",
            label: "Référencement Google (invisible sur la page)",
            fields: [
              { type: "string", name: "title", label: "Titre Google", isTitle: true, required: true },
              { type: "string", name: "description", label: "Description Google", ui: { component: "textarea" } },
              { type: "image", name: "ogImage", label: "Image de partage (réseaux / Pinterest)" },
              { type: "string", name: "ogImageAlt", label: "Description de l'image de partage" },
            ],
          },
          {
            type: "object",
            name: "blocks",
            label: "Blocs de la page",
            description:
              "Ajoutez, supprimez ou déplacez les blocs pour changer l'ordre. Cliquez un bloc pour modifier ses textes et photos.",
            list: true,
            ui: { visualSelector: true },
            templates: [
              heroHome,
              pageHeader,
              clients,
              cardGrid,
              processBlock,
              portfolio,
              about,
              blogPreview,
              cta,
              richText,
            ],
          },
        ],
      },
      {
        name: "blog",
        label: "Articles du blog",
        path: "content/blog",
        format: "md",
        ui: {
          router: ({ document }) => `/blog/${document._sys.filename}.html`,
        },
        fields: [
          { type: "string", name: "title", label: "Titre de l'article", isTitle: true, required: true },
          { type: "datetime", name: "date", label: "Date" },
          {
            type: "string",
            name: "category",
            label: "Catégorie",
            options: [
              "Ateliers & Evenements",
              "Déco/Maison",
              "Recettes",
              "Illustrations",
              "Papier",
              "Journal",
              "Accessoires",
              "Mode",
              "Couture",
              "Lifestyle",
              "DIY",
            ],
          },
          { type: "string", name: "excerpt", label: "Résumé", ui: { component: "textarea" } },
          { type: "image", name: "image", label: "Image à la une" },
          { type: "string", name: "image_alt", label: "Description de l'image à la une" },
          { type: "rich-text", name: "body", label: "Texte de l'article", isBody: true },
        ],
      },
    ],
  },
});
