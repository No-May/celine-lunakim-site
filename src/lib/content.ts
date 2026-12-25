import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { categorySlug } from "./paths";

const ROOT = process.cwd();

export type SiteData = Record<string, any>;
export type PageData = {
  seo?: Record<string, string>;
  blocks?: Array<Record<string, any>>;
};
export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  categorySlug: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  bodyMarkdown: string;
  bodyHtml: string;
};

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

export function loadSiteFile(): SiteData {
  return readJson<SiteData>(path.join(ROOT, "content/site.json"));
}

export function loadPageFile(slug: string): PageData {
  return readJson<PageData>(path.join(ROOT, "content/pages", `${slug}.json`));
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  if (!raw.startsWith("---")) return { data: {}, body: raw };
  const end = raw.indexOf("\n---", 3);
  if (end === -1) return { data: {}, body: raw };
  const yaml = raw.slice(4, end).trim();
  const body = raw.slice(end + 4).replace(/^\s*\n/, "");
  const data: Record<string, string> = {};
  for (const line of yaml.split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return { data, body };
}

export function loadBlogFiles(): BlogPost[] {
  const dir = path.join(ROOT, "content/blog");
  const posts = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const slug = name.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(dir, name), "utf8");
      const { data, body } = parseFrontmatter(raw);
      const category = data.category || "";
      return {
        slug,
        title: data.title || slug,
        date: data.date || "",
        category,
        categorySlug: categorySlug(category),
        excerpt: data.excerpt || "",
        image: data.image || "",
        imageAlt: data.image_alt || data.title || "",
        bodyMarkdown: body,
        bodyHtml: marked.parse(body, { async: false }) as string,
      };
    });
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
  return posts;
}

export function loadBlogFile(slug: string): BlogPost | undefined {
  return loadBlogFiles().find((post) => post.slug === slug);
}

export const BLOG_FILTERS = [
  { slug: "all", label: "Tous" },
  { slug: "ateliers-evenements", label: "Ateliers & Evenements" },
  { slug: "deco-maison", label: "Déco/Maison" },
  { slug: "recettes", label: "Recettes" },
  { slug: "illustrations", label: "Illustrations" },
  { slug: "papier", label: "Papier" },
  { slug: "journal", label: "Journal" },
  { slug: "accessoires", label: "Accessoires" },
  { slug: "mode", label: "Mode" },
  { slug: "couture", label: "Couture" },
  { slug: "lifestyle", label: "Lifestyle" },
  { slug: "diy", label: "DIY" },
];
