const ABSOLUTE = /^(https?:|mailto:|tel:|data:)/i;

export function withBase(path = ""): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  if (!path) return `${base}/` || "/";
  if (ABSOLUTE.test(path) || path.startsWith("#")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}` || normalized;
}

const TINA_ASSET_PREFIX = /^https:\/\/assets\.tina\.io\/[^/]+\//i;

export function assetUrl(path = ""): string {
  if (!path) return "";
  // TinaCloud réécrit les médias locaux vers https://assets.tina.io/<clientId>/... au build cloud.
  // On ramène ces URL vers notre propre domaine pour préserver la CSP stricte et le SEO images.
  if (TINA_ASSET_PREFIX.test(path)) {
    const rel = path.replace(TINA_ASSET_PREFIX, "").replace(/^\/+/, "");
    const normalized = rel.startsWith("assets/") ? `/${rel}` : `/assets/img/${rel}`;
    return withBase(normalized);
  }
  if (ABSOLUTE.test(path)) return path;
  return withBase(path.startsWith("/") ? path : `/${path}`);
}

export function pageHref(slug: string): string {
  if (!slug || slug === "accueil" || slug === "index") return withBase("/");
  if (slug === "blog") return withBase("/blog/index.html");
  return withBase(`/${slug}.html`);
}

export function blogHref(slug: string): string {
  return withBase(`/blog/${slug}.html`);
}

export function devisMailto(email: string, subject: string, body: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${email}${query ? `?${query}` : ""}`;
}

export function categorySlug(category: string): string {
  return category
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatFrenchDate(value?: string | null): string {
  if (!value) return "";
  const iso = value.slice(0, 10);
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Date(year, month - 1, day).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function isoDate(value?: string | null): string {
  return value ? value.slice(0, 10) : "";
}
