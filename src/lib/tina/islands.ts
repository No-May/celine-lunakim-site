import type { IslandRegistry } from "@tinacms/astro/experimental";
import Header from "../../components/Header.astro";
import Footer from "../../components/Footer.astro";
import PageBlocks from "../../components/PageBlocks.astro";
import BlogArticle from "../../components/BlogArticle.astro";
import { getBlogPost, getPage, getSite } from "./data";

export const islands: IslandRegistry = {
  header: {
    fetch: () => getSite(),
    component: Header,
    wrapper: { tag: "div", className: "tina-header-island" },
    propsFromData: (data) => ({
      site: (data as any)?.data?.site ?? (data as any)?.site,
    }),
  },
  footer: {
    fetch: () => getSite(),
    component: Footer,
    wrapper: { tag: "div", className: "tina-footer-island" },
    propsFromData: (data) => ({
      site: (data as any)?.data?.site ?? (data as any)?.site,
    }),
  },
  page: {
    fetch: (_request, params) => getPage(params.get("slug") || "accueil"),
    component: PageBlocks,
    wrapper: { tag: "div", className: "tina-page-island" },
    propsFromData: (data) => ({
      page: (data as any)?.data?.page ?? (data as any)?.page,
    }),
  },
  blogPost: {
    fetch: async (_request, params) => {
      const result = await getBlogPost(params.get("slug") || "");
      return result;
    },
    component: BlogArticle,
    wrapper: { tag: "div", className: "tina-article-island" },
    propsFromData: (data) => ({
      post: (data as any)?.post ?? (data as any)?.data?.blog,
      tinaBody: (data as any)?.tinaBody ?? (data as any)?.data?.blog?.body,
    }),
  },
};
