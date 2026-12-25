import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.CHECK_BASE || "http://127.0.0.1:4173";
const OUT = "/opt/cursor/artifacts";
fs.mkdirSync(OUT, { recursive: true });

const results = [];

function record(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`${ok ? "OK" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
}

async function auditPage(page, label) {
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  const srcs = await page.evaluate(() =>
    [...new Set([...document.images].map((img) => img.currentSrc || img.src).filter(Boolean))]
  );
  const broken = [];
  for (const src of srcs) {
    const response = await page.request.get(src);
    if (!response.ok()) broken.push(`${src} (${response.status()})`);
  }
  record(`${label}: no horizontal overflow`, !overflow);
  record(`${label}: no broken images`, broken.length === 0, broken.slice(0, 5).join(", "));
  record(`${label}: no console errors`, errors.length === 0, errors.slice(0, 5).join(" | "));
  return errors;
}

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktop.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await desktop.screenshot({ path: path.join(OUT, "accueil-desktop-1440x900.png"), fullPage: false });
  await auditPage(desktop, "accueil desktop");
  const nav = await desktop.evaluate(() => {
    const links = [...document.querySelectorAll(".site-nav .nav-link")];
    const tops = links.map((el) => Math.round(el.getBoundingClientRect().top));
    const sameLine = tops.every((top) => Math.abs(top - tops[0]) < 4);
    return { count: links.length, sameLine, labels: links.map((el) => el.textContent.trim()) };
  });
  record("desktop menu has 7 tabs", nav.count === 7, nav.labels.join(" | "));
  record("desktop menu stays on one line", nav.sameLine);
  const hero = await desktop.locator("[data-parallax-hero]").count();
  record("hero image present", hero === 1);
  const clients = await desktop.locator(".clients-logos").count();
  record("clients mosaic present", clients === 1);

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await mobile.screenshot({ path: path.join(OUT, "accueil-mobile-390x844.png"), fullPage: false });
  await auditPage(mobile, "accueil mobile");
  const menuVisible = await mobile.locator("[data-nav-toggle]").isVisible();
  record("mobile Menu button visible", menuVisible);
  await mobile.locator("[data-nav-toggle]").click();
  const drawerOpen = await mobile.locator(".site-nav.is-open").count();
  record("mobile drawer opens", drawerOpen === 1);
  const socials = await mobile.locator(".nav-social .social-btn").count();
  record("mobile drawer has 4 social icons", socials === 4);
  await mobile.screenshot({ path: path.join(OUT, "accueil-mobile-menu.png"), fullPage: false });

  const evjf = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await evjf.goto(`${BASE}/evjf-baby-shower.html`, { waitUntil: "networkidle" });
  await evjf.locator("text=Atelier floral").first().scrollIntoViewIfNeeded();
  await evjf.screenshot({ path: path.join(OUT, "evjf-atelier-floral.png"), fullPage: false });
  await auditPage(evjf, "EVJF");
  const floral = await evjf.locator("text=Atelier floral").count();
  record("EVJF floral card present", floral > 0);
  const crown = await evjf.locator("img.img-crown").count();
  record("EVJF floral image uses crown crop", crown === 1);

  const blog = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await blog.goto(`${BASE}/blog/index.html`, { waitUntil: "networkidle" });
  await blog.screenshot({ path: path.join(OUT, "blog-index.png"), fullPage: false });
  await auditPage(blog, "blog");
  const filters = await blog.locator("[data-blog-filter]").count();
  record("blog has 12 filters", filters === 12, String(filters));
  const visibleBefore = await blog.locator("[data-blog-card]:not([hidden])").count();
  record("blog shows 18 cards on page 1", visibleBefore === 18, String(visibleBefore));
  await blog.locator("[data-blog-filter='recettes']").click();
  const recettes = await blog.locator("[data-blog-card]:not([hidden])").count();
  record("recipe filter shows up to 18 cards", recettes > 0 && recettes <= 18, String(recettes));
  const countText = await blog.locator("[data-blog-count]").innerText();
  record("recipe filter updates count", countText.includes("31"), countText);
  await blog.locator("[data-blog-filter='all']").click();
  await blog.locator("[data-page-next]").click();
  const pageInfo = await blog.locator("[data-page-info]").innerText();
  record("pagination goes to page 2", pageInfo.includes("Page 2"), pageInfo);
  await blog.screenshot({ path: path.join(OUT, "blog-page-2.png"), fullPage: false });

  const article = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await article.goto(`${BASE}/blog/evenement-a-feyzin-marche-aux-plantes-atelier-creation-de-terrarium.html`, { waitUntil: "networkidle" });
  await auditPage(article, "article");
  record("article has featured image", (await article.locator(".article-hero-img img").count()) === 1);
  record("article has prev/next nav", (await article.locator(".article-nav a").count()) >= 2);

  const failed = results.filter((item) => !item.ok);
  fs.writeFileSync(path.join(OUT, "visual-check.json"), JSON.stringify({ results, failed: failed.length }, null, 2));
  if (failed.length) {
    console.error(`\n${failed.length} check(s) failed`);
    process.exit(1);
  }
  console.log("\nAll visual checks passed");
} finally {
  await browser.close();
}
