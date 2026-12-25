// tina/config.ts
import { defineConfig } from "tinacms";
var branch = process.env.TINA_BRANCH || process.env.GITHUB_BRANCH || process.env.CF_PAGES_BRANCH || process.env.HEAD || "main";
var cropOptions = [
  { value: "img-center", label: "Centr\xE9" },
  { value: "img-portrait", label: "Portrait (haut)" },
  { value: "img-crown", label: "Couronne (EVJF)" },
  { value: "img-bottom", label: "Bas de l'image" },
  { value: "img-top", label: "Haut de l'image" }
];
var imageFields = [
  {
    type: "image",
    name: "image",
    label: "Photo",
    description: "Cliquez pour choisir une image d\xE9j\xE0 pr\xE9sente, ou t\xE9l\xE9versez-en une nouvelle."
  },
  {
    type: "string",
    name: "imageAlt",
    label: "Description de la photo",
    description: "Texte lu par Google et les lecteurs d'\xE9cran. D\xE9crivez simplement ce que l'on voit."
  },
  {
    type: "string",
    name: "imageCrop",
    label: "Cadrage de la photo",
    options: cropOptions
  }
];
var heroHome = {
  name: "heroHome",
  label: "Banni\xE8re d'accueil",
  ui: {
    previewSrc: "/assets/img/hero-atelier-floral.webp"
  },
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "titleBefore", label: "Titre \u2014 d\xE9but" },
    { type: "string", name: "titleEm", label: "Titre \u2014 mot en italique dor\xE9" },
    { type: "string", name: "titleAfter", label: "Titre \u2014 fin" },
    { type: "string", name: "pillars", label: "Ligne des publics (particuliers, entreprises\u2026)" },
    { type: "string", name: "text", label: "Texte d'introduction", ui: { component: "textarea" } },
    ...imageFields,
    { type: "string", name: "primaryCtaLabel", label: "Bouton principal \u2014 texte" },
    { type: "string", name: "primaryCtaHref", label: "Bouton principal \u2014 lien (ex. contact.html)" },
    { type: "string", name: "secondaryCtaLabel", label: "Bouton secondaire \u2014 texte" },
    { type: "string", name: "secondaryCtaHref", label: "Bouton secondaire \u2014 lien" }
  ]
};
var pageHeader = {
  name: "pageHeader",
  label: "En-t\xEAte de page",
  fields: [
    { type: "string", name: "breadcrumb", label: "Nom dans le fil d'Ariane" },
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre de la page" },
    { type: "string", name: "lead", label: "Texte d'introduction", ui: { component: "textarea" } }
  ]
};
var clients = {
  name: "clients",
  label: "Mosa\xEFque \xAB Ils nous ont fait confiance \xBB",
  fields: [
    {
      type: "string",
      name: "note",
      label: "Information",
      description: "Le titre et l'image de cette mosa\xEFque se modifient dans \xAB Param\xE8tres du site \xBB. Ce bloc sert uniquement \xE0 l'afficher ici.",
      ui: { component: "textarea" }
    }
  ]
};
var cardGrid = {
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
        { value: "services", label: "Cartes services (accueil, EVJF, entreprises\u2026)" },
        { value: "workshops", label: "Cartes ateliers (page Ateliers cr\xE9atifs)" }
      ]
    },
    { type: "boolean", name: "centered", label: "Centrer le titre" },
    { type: "boolean", name: "altBackground", label: "Fond l\xE9g\xE8rement plus fonc\xE9" },
    {
      type: "object",
      name: "cards",
      label: "Cartes",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || "Carte" })
      },
      fields: [
        { type: "string", name: "tag", label: "Petit label dor\xE9" },
        { type: "string", name: "title", label: "Titre de la carte" },
        { type: "string", name: "description", label: "Texte", ui: { component: "textarea" } },
        ...imageFields,
        { type: "string", name: "items", label: "Liste \xE0 puces", list: true },
        { type: "string", name: "chips", label: "Pastilles (page ateliers)", list: true },
        {
          type: "object",
          name: "links",
          label: "Liens en bas de carte",
          list: true,
          ui: { itemProps: (item) => ({ label: item?.label || "Lien" }) },
          fields: [
            { type: "string", name: "label", label: "Texte du lien" },
            { type: "string", name: "href", label: "Adresse (ex. ateliers-creatifs.html)" }
          ]
        }
      ]
    },
    { type: "string", name: "footerCtaLabel", label: "Bouton sous la grille \u2014 texte (optionnel)" },
    { type: "string", name: "footerCtaHref", label: "Bouton sous la grille \u2014 lien (optionnel)" }
  ]
};
var processBlock = {
  name: "process",
  label: "D\xE9roul\xE9 en \xE9tapes",
  fields: [
    { type: "string", name: "ariaLabel", label: "Description accessibilit\xE9 (invisible)" },
    {
      type: "object",
      name: "steps",
      label: "\xC9tapes",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "\xC9tape" }) },
      fields: [
        { type: "string", name: "num", label: "Num\xE9ro (01, 02\u2026)" },
        { type: "string", name: "title", label: "Titre" },
        { type: "string", name: "text", label: "Texte", ui: { component: "textarea" } }
      ]
    }
  ]
};
var portfolio = {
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
      ui: { itemProps: (item) => ({ label: item?.title || "R\xE9alisation" }) },
      fields: [
        {
          type: "string",
          name: "category",
          label: "Cat\xE9gorie du filtre",
          options: [
            { value: "vegetal", label: "V\xE9g\xE9tal & DIY" },
            { value: "floral", label: "EVJF & Floral" },
            { value: "deco", label: "D\xE9coration" }
          ]
        },
        { type: "string", name: "categoryLabel", label: "Nom de cat\xE9gorie affich\xE9" },
        { type: "string", name: "title", label: "Titre sous la photo" },
        { type: "string", name: "lightboxTitle", label: "Titre dans la grande vue" },
        { type: "string", name: "lightboxSubtitle", label: "Sous-titre dans la grande vue" },
        ...imageFields
      ]
    }
  ]
};
var about = {
  name: "about",
  label: "Section \xC0 propos / texte + photo",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    ...imageFields,
    { type: "string", name: "paragraphs", label: "Paragraphes", list: true, ui: { component: "textarea" } },
    {
      type: "object",
      name: "stats",
      label: "Chiffres cl\xE9s",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.value || "Chiffre" }) },
      fields: [
        { type: "string", name: "value", label: "Chiffre" },
        { type: "string", name: "label", label: "L\xE9gende" }
      ]
    },
    { type: "string", name: "ctaLabel", label: "Bouton \u2014 texte" },
    { type: "string", name: "ctaHref", label: "Bouton \u2014 lien" },
    { type: "boolean", name: "ctaMailto", label: "Le bouton ouvre un e-mail de demande de devis" },
    { type: "boolean", name: "altBackground", label: "Fond l\xE9g\xE8rement plus fonc\xE9" }
  ]
};
var blogPreview = {
  name: "blogPreview",
  label: "Aper\xE7u du blog",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    { type: "string", name: "lead", label: "Texte d'introduction", ui: { component: "textarea" } },
    { type: "string", name: "ctaLabel", label: "Bouton vers le blog \u2014 texte" },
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
          description: "Exemple : evenement-a-feyzin-marche-aux-plantes-atelier-creation-de-terrarium"
        },
        { type: "string", name: "excerpt", label: "R\xE9sum\xE9 affich\xE9", ui: { component: "textarea" } },
        ...imageFields
      ]
    }
  ]
};
var cta = {
  name: "cta",
  label: "Appel \xE0 l'action / coordonn\xE9es",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    { type: "string", name: "lead", label: "Texte", ui: { component: "textarea" } },
    { type: "string", name: "primaryCtaLabel", label: "Bouton principal \u2014 texte" },
    { type: "boolean", name: "primaryCtaMailto", label: "Le bouton principal ouvre un e-mail de devis" },
    { type: "string", name: "primaryCtaHref", label: "Bouton principal \u2014 lien (si ce n'est pas un e-mail)" },
    { type: "string", name: "secondaryCtaLabel", label: "Bouton secondaire \u2014 texte" },
    { type: "string", name: "secondaryCtaHref", label: "Bouton secondaire \u2014 lien" },
    { type: "boolean", name: "secondaryCtaExternal", label: "Le bouton secondaire ouvre un autre site" },
    { type: "string", name: "checklistTitle", label: "Titre de la liste \xE0 droite" },
    { type: "string", name: "checklistItems", label: "\xC9l\xE9ments de la liste", list: true },
    { type: "boolean", name: "showSocials", label: "Afficher les 4 ic\xF4nes (YouTube, Pinterest, Instagram, e-mail)" },
    { type: "string", name: "emailNote", label: "Texte avant l'adresse e-mail" },
    { type: "string", name: "zoneNote", label: "Texte de zone d'intervention" }
  ]
};
var richText = {
  name: "richText",
  label: "Bloc texte / image libre",
  fields: [
    { type: "string", name: "eyebrow", label: "Petite ligne au-dessus du titre" },
    { type: "string", name: "title", label: "Titre" },
    { type: "rich-text", name: "body", label: "Texte libre" },
    ...imageFields,
    { type: "boolean", name: "altBackground", label: "Fond l\xE9g\xE8rement plus fonc\xE9" }
  ]
};
var config_default = defineConfig({
  branch,
  clientId: process.env.PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "assets/img/uploads",
      publicFolder: "public"
    }
  },
  schema: {
    collections: [
      {
        name: "site",
        label: "Param\xE8tres du site",
        path: "content",
        format: "json",
        match: { include: "site" },
        ui: {
          allowedActions: { create: false, delete: false },
          global: true
        },
        fields: [
          { type: "string", name: "site_name", label: "Nom du site", isTitle: true, required: true },
          { type: "string", name: "site_url", label: "Adresse du site (https://\u2026)" },
          { type: "string", name: "email", label: "E-mail de contact" },
          { type: "string", name: "zone", label: "Zone d'intervention" },
          { type: "string", name: "devisButtonLabel", label: "Texte du bouton devis" },
          { type: "string", name: "devis_mailto_subject", label: "Objet de l'e-mail de devis" },
          {
            type: "string",
            name: "devis_mailto_body",
            label: "Message pr\xE9-rempli de l'e-mail de devis",
            ui: { component: "textarea" }
          },
          { type: "string", name: "youtube_url", label: "Lien YouTube" },
          { type: "string", name: "pinterest_url", label: "Lien Pinterest" },
          { type: "string", name: "instagram_url", label: "Lien Instagram" },
          { type: "image", name: "logo", label: "Logo (en-t\xEAte)" },
          { type: "string", name: "logoAlt", label: "Description du logo" },
          { type: "image", name: "logoFooter", label: "Logo (pied de page)" },
          { type: "string", name: "navAccueil", label: "Menu \u2014 Accueil" },
          { type: "string", name: "navAteliers", label: "Menu \u2014 Ateliers cr\xE9atifs" },
          { type: "string", name: "navEvjf", label: "Menu \u2014 Evjf & baby shower" },
          { type: "string", name: "navEntreprises", label: "Menu \u2014 Entreprises" },
          { type: "string", name: "navCollectivites", label: "Menu \u2014 Collectivit\xE9s" },
          { type: "string", name: "navBlog", label: "Menu \u2014 Blog" },
          { type: "string", name: "navContact", label: "Menu \u2014 Contact" },
          { type: "string", name: "navBlogFooter", label: "Pied de page \u2014 lien Blog" },
          { type: "string", name: "footer_description", label: "Pied de page \u2014 texte", ui: { component: "textarea" } },
          { type: "string", name: "footer_copyright", label: "Pied de page \u2014 copyright" },
          { type: "string", name: "footer_note", label: "Pied de page \u2014 petite note" },
          { type: "string", name: "clients_title", label: "Titre \xAB Ils nous ont fait confiance \xBB" },
          { type: "image", name: "clients_image", label: "Image des logos clients" },
          {
            type: "string",
            name: "clients_image_alt",
            label: "Description de l'image des logos",
            ui: { component: "textarea" }
          },
          { type: "string", name: "blogIndexEyebrow", label: "Blog \u2014 petite ligne d'en-t\xEAte" },
          { type: "string", name: "blogIndexTitle", label: "Blog \u2014 titre de la page" },
          { type: "string", name: "blogIndexLead", label: "Blog \u2014 texte d'introduction", ui: { component: "textarea" } },
          { type: "string", name: "blogIndexSeoTitle", label: "Blog \u2014 titre Google" },
          {
            type: "string",
            name: "blogIndexSeoDescription",
            label: "Blog \u2014 description Google",
            ui: { component: "textarea" }
          }
        ]
      },
      {
        name: "page",
        label: "Pages principales",
        path: "content/pages",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
          router: ({ document }) => document._sys.filename === "accueil" ? "/" : `/${document._sys.filename}.html`
        },
        fields: [
          {
            type: "object",
            name: "seo",
            label: "R\xE9f\xE9rencement Google (invisible sur la page)",
            fields: [
              { type: "string", name: "title", label: "Titre Google", isTitle: true, required: true },
              { type: "string", name: "description", label: "Description Google", ui: { component: "textarea" } },
              { type: "image", name: "ogImage", label: "Image de partage (r\xE9seaux / Pinterest)" },
              { type: "string", name: "ogImageAlt", label: "Description de l'image de partage" }
            ]
          },
          {
            type: "object",
            name: "blocks",
            label: "Blocs de la page",
            description: "Ajoutez, supprimez ou d\xE9placez les blocs pour changer l'ordre. Cliquez un bloc pour modifier ses textes et photos.",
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
              richText
            ]
          }
        ]
      },
      {
        name: "blog",
        label: "Articles du blog",
        path: "content/blog",
        format: "md",
        ui: {
          router: ({ document }) => `/blog/${document._sys.filename}.html`
        },
        fields: [
          { type: "string", name: "title", label: "Titre de l'article", isTitle: true, required: true },
          { type: "datetime", name: "date", label: "Date" },
          {
            type: "string",
            name: "category",
            label: "Cat\xE9gorie",
            options: [
              "Ateliers & Evenements",
              "D\xE9co/Maison",
              "Recettes",
              "Illustrations",
              "Papier",
              "Journal",
              "Accessoires",
              "Mode",
              "Couture",
              "Lifestyle",
              "DIY"
            ]
          },
          { type: "string", name: "excerpt", label: "R\xE9sum\xE9", ui: { component: "textarea" } },
          { type: "image", name: "image", label: "Image \xE0 la une" },
          { type: "string", name: "image_alt", label: "Description de l'image \xE0 la une" },
          { type: "rich-text", name: "body", label: "Texte de l'article", isBody: true }
        ]
      }
    ]
  }
});
export {
  config_default as default
};
