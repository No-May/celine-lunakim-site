import { requestWithMetadata, type QueryResult } from "@tinacms/astro/data";
import client from "../../../tina/__generated__/client";
import {
  loadBlogFile,
  loadBlogFiles,
  loadPageFile,
  loadSiteFile,
  type BlogPost,
  type PageData,
  type SiteData,
} from "../content";
import { categorySlug } from "../paths";

function tinaAvailable(): boolean {
  return Boolean(process.env.TINA_GRAPHQL_URL || process.env.NODE_ENV !== "production" || true);
}

async function tryTina<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch {
    return null;
  }
}

export async function getSite(): Promise<QueryResult<{ site: SiteData }>> {
  const fallback = { site: loadSiteFile() };
  const result = await tryTina(() => client.queries.site({ relativePath: "site.json" }));
  if (result?.data?.site) {
    return requestWithMetadata(result as any);
  }
  return requestWithMetadata({
    data: fallback,
    query: "",
    variables: { relativePath: "site.json" },
  });
}

export async function getPage(slug: string): Promise<QueryResult<{ page: PageData }>> {
  const relativePath = `${slug}.json`;
  const result = await tryTina(() => client.queries.page({ relativePath }));
  if (result?.data?.page) {
    return requestWithMetadata(result as any, { priority: "primary" });
  }
  return requestWithMetadata(
    {
      data: { page: loadPageFile(slug) },
      query: "",
      variables: { relativePath },
    },
    { priority: "primary" }
  );
}

function mapBlogNode(node: any, fallback?: BlogPost): BlogPost {
  const slug = node?._sys?.filename || fallback?.slug || "";
  const category = node?.category || fallback?.category || "";
  return {
    slug,
    title: node?.title || fallback?.title || slug,
    date: (node?.date || fallback?.date || "").toString(),
    category,
    categorySlug: categorySlug(category),
    excerpt: node?.excerpt || fallback?.excerpt || "",
    image: node?.image || fallback?.image || "",
    imageAlt: node?.image_alt || fallback?.imageAlt || node?.title || "",
    bodyMarkdown: fallback?.bodyMarkdown || "",
    bodyHtml: fallback?.bodyHtml || "",
    ...(node?.body ? { tinaBody: node.body } : {}),
  } as BlogPost & { tinaBody?: unknown };
}

export async function getBlogPost(slug: string) {
  const relativePath = `${slug}.md`;
  const fallback = loadBlogFile(slug);
  const result = await tryTina(() => client.queries.blog({ relativePath }));
  if (result?.data?.blog) {
    const wrapped = await requestWithMetadata(result as any, { priority: "primary" });
    return {
      ...wrapped,
      post: mapBlogNode(result.data.blog, fallback),
      tinaBody: (result.data.blog as any).body,
    };
  }
  if (!fallback) return null;
  const wrapped = await requestWithMetadata(
    {
      data: { blog: fallback },
      query: "",
      variables: { relativePath },
    },
    { priority: "primary" }
  );
  return { ...wrapped, post: fallback, tinaBody: null };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const fallback = loadBlogFiles();
  const result = await tryTina(() =>
    client.queries.blogConnection({ first: 300, sort: "date" })
  );
  const edges = result?.data?.blogConnection?.edges || [];
  if (!edges.length) return fallback;
  const mapped = edges
    .map((edge: any) => {
      const node = edge?.node;
      const slug = node?._sys?.filename;
      return mapBlogNode(node, fallback.find((post) => post.slug === slug));
    })
    .filter((post: BlogPost) => post.slug);
  mapped.sort((a: BlogPost, b: BlogPost) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return mapped.length ? mapped : fallback;
}

void tinaAvailable;
