import fs from "node:fs";
import path from "node:path";

function findHtmlRoot() {
  if (fs.existsSync("dist/client/index.html")) return "dist/client";
  if (fs.existsSync("dist/index.html")) return "dist";
  throw new Error("Sortie HTML introuvable après astro build.");
}

const root = findHtmlRoot();
const blogHtml = path.join(root, "blog.html");
const blogIndex = path.join(root, "blog", "index.html");
fs.mkdirSync(path.join(root, "blog"), { recursive: true });
if (fs.existsSync(blogHtml)) {
  fs.copyFileSync(blogHtml, blogIndex);
}

const required = [
  "index.html",
  "ateliers-creatifs.html",
  "evjf-baby-shower.html",
  "entreprises.html",
  "collectivites.html",
  "contact.html",
  "404.html",
  "blog/index.html",
  "sitemap.xml",
  "_headers",
  "_redirects",
  "robots.txt",
];
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Fichier manquant dans le build : ${file}`);
  }
}

const articles = fs.readdirSync(path.join(root, "blog")).filter((name) => name.endsWith(".html") && name !== "index.html");
if (articles.length !== 188) {
  throw new Error(`Attendu 188 articles, trouvé ${articles.length}`);
}

fs.rmSync("dist-site", { recursive: true, force: true });
fs.cpSync(root, "dist-site", { recursive: true });
console.log(`Build statique prêt dans dist-site/ (${articles.length} articles).`);
