#!/usr/bin/env python3
"""Convertit les JSON extraits du site statique en pages TinaCMS à blocs."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path("/workspace")
PAGES = ROOT / "content" / "pages"
SITE = ROOT / "content" / "site.json"


def load(name: str) -> dict:
    return json.loads((PAGES / f"{name}.json").read_text(encoding="utf-8"))


def dump(name: str, data: dict) -> None:
    (PAGES / f"{name}.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


def seo_of(src: dict) -> dict:
    seo = src.get("seo") or {}
    return {
        "title": seo.get("title", ""),
        "description": seo.get("description", ""),
        "ogImage": seo.get("og_image", ""),
        "ogImageAlt": seo.get("og_image_alt", ""),
    }


def cards_from(items: list, layout: str) -> dict:
    cards = []
    for item in items:
        cards.append(
            {
                "tag": item.get("tag", ""),
                "title": item.get("title", ""),
                "description": item.get("description", ""),
                "image": item.get("image", ""),
                "imageAlt": item.get("image_alt", ""),
                "imageCrop": item.get("image_crop", "img-center"),
                "items": item.get("items") or [],
                "chips": item.get("chips") or [],
                "links": [
                    {"label": link.get("label", ""), "href": link.get("href", "")}
                    for link in (item.get("links") or [])
                ],
            }
        )
    return {"_template": "cardGrid", "layout": layout, "cards": cards}


def cta_from(card: dict, extra: dict | None = None) -> dict:
    block = {
        "_template": "cta",
        "eyebrow": card.get("eyebrow", ""),
        "title": card.get("title", ""),
        "lead": card.get("lead", ""),
        "primaryCtaLabel": card.get("primary_cta_label", ""),
        "primaryCtaMailto": bool(card.get("primary_cta_mailto", True)),
        "primaryCtaHref": card.get("primary_cta_href", ""),
        "secondaryCtaLabel": card.get("secondary_cta_label", ""),
        "secondaryCtaHref": card.get("secondary_cta_href", ""),
        "secondaryCtaExternal": False,
        "checklistTitle": card.get("checklist_title", ""),
        "checklistItems": card.get("checklist_items") or [],
        "showSocials": False,
        "emailNote": "",
        "zoneNote": "",
    }
    if extra:
        block.update(extra)
    return block


def about_from(section: dict, mailto_cta: bool = False) -> dict:
    return {
        "_template": "about",
        "eyebrow": section.get("eyebrow", ""),
        "title": section.get("title", ""),
        "image": section.get("image", ""),
        "imageAlt": section.get("image_alt", ""),
        "imageCrop": section.get("image_crop", "img-center"),
        "paragraphs": section.get("paragraphs")
        or ([section["text"]] if section.get("text") else []),
        "stats": section.get("stats") or [],
        "ctaLabel": section.get("cta_label", ""),
        "ctaHref": section.get("cta_href", ""),
        "ctaMailto": mailto_cta,
        "altBackground": True,
    }


def page_header(hero: dict) -> dict:
    return {
        "_template": "pageHeader",
        "breadcrumb": hero.get("breadcrumb", ""),
        "eyebrow": hero.get("eyebrow", ""),
        "title": hero.get("title", ""),
        "lead": hero.get("lead", ""),
    }


def convert_accueil(src: dict) -> dict:
    hero = src["hero"]
    services = src["services_section"]
    portfolio = src["portfolio_section"]
    blog = src["blog_section"]
    return {
        "seo": seo_of(src),
        "blocks": [
            {
                "_template": "heroHome",
                "eyebrow": hero["eyebrow"],
                "titleBefore": hero["title_before"],
                "titleEm": hero["title_em"],
                "titleAfter": hero["title_after"],
                "pillars": hero["pillars"],
                "text": hero["text"],
                "image": hero["image"],
                "imageAlt": hero["image_alt"],
                "primaryCtaLabel": hero["primary_cta_label"],
                "primaryCtaHref": hero["primary_cta_href"],
                "secondaryCtaLabel": hero["secondary_cta_label"],
                "secondaryCtaHref": hero["secondary_cta_href"],
            },
            {"_template": "clients"},
            {
                **cards_from(services["cards"], "services"),
                "eyebrow": services["eyebrow"],
                "title": services["title"],
                "lead": services["lead"],
                "centered": True,
                "altBackground": False,
            },
            {
                "_template": "portfolio",
                "eyebrow": portfolio["eyebrow"],
                "title": portfolio["title"],
                "lead": portfolio["lead"],
                "items": [
                    {
                        "category": item["category"],
                        "categoryLabel": item["category_label"],
                        "title": item["title"],
                        "lightboxTitle": item["lightbox_title"],
                        "lightboxSubtitle": item["lightbox_subtitle"],
                        "image": item["image"],
                        "imageAlt": item["image_alt"],
                        "imageCrop": item.get("image_crop", "img-center"),
                    }
                    for item in portfolio["items"]
                ],
            },
            {
                "_template": "blogPreview",
                "eyebrow": blog["eyebrow"],
                "title": blog["title"],
                "lead": blog["lead"],
                "ctaLabel": blog["cta_label"],
                "posts": [
                    {
                        "slug": "evenement-a-feyzin-marche-aux-plantes-atelier-creation-de-terrarium",
                        "excerpt": "Pour la 1ère édition du Marché aux plantes au Parc de l'Europe à Feyzin, un atelier DIY mini-terrarium ouvert dès 6 ans pour une parenthèse végétale apaisante.",
                        "image": "/assets/img/blog-feyzin-terrarium.webp",
                        "imageAlt": "Atelier création de mini-terrarium pour le Marché aux plantes de Feyzin",
                        "imageCrop": "img-center",
                    },
                    {
                        "slug": "retour-sur-latelier-diy-eco-responsable-pour-la-ville-de-saint-priest",
                        "excerpt": "Retour en images sur l'atelier d'art végétal animé lors du festival Récup & Fabrik : deux sessions complètes autour du zéro déchet et du faire soi-même.",
                        "image": "/assets/img/blog-saint-priest.webp",
                        "imageAlt": "Atelier d'art végétal zéro déchet au festival Récup & Fabrik à Saint-Priest",
                        "imageCrop": "img-portrait",
                    },
                    {
                        "slug": "animation-printaniere-sur-salaise-sur-sanne",
                        "excerpt": "Un atelier créatif autour de l'embossage sur métal doré au Centre Commercial Green 7 pour réaliser de délicats oiseaux suspendus aux couleurs du printemps.",
                        "image": "/assets/img/blog-salaise-oiseaux.webp",
                        "imageAlt": "Suspensions oiseaux en métal doré embossé lors de l'animation à Salaise-sur-Sanne",
                        "imageCrop": "img-center",
                    },
                ],
            },
            about_from(src["about_section"]),
        ],
    }


def convert_ateliers(src: dict) -> dict:
    return {
        "seo": seo_of(src),
        "blocks": [
            page_header(src["hero"]),
            {
                **cards_from(src["workshops"], "workshops"),
                "eyebrow": "",
                "title": "",
                "lead": "",
                "centered": False,
                "altBackground": False,
            },
            {
                "_template": "process",
                "ariaLabel": "Comment réserver un atelier",
                "steps": src["process_steps"],
            },
            cta_from(src["cta_card"]),
        ],
    }


def convert_evjf(src: dict) -> dict:
    return {
        "seo": seo_of(src),
        "blocks": [
            page_header(src["hero"]),
            {
                **cards_from(src["cards"], "services"),
                "eyebrow": "",
                "title": "",
                "lead": "",
                "centered": False,
                "altBackground": False,
            },
            cta_from(src["cta_card"]),
        ],
    }


def convert_entreprises(src: dict) -> dict:
    blocks = [page_header(src["hero"])]
    if src.get("show_clients"):
        blocks.append({"_template": "clients"})
    blocks.append(
        {
            **cards_from(src["cards"], "services"),
            "eyebrow": "",
            "title": "",
            "lead": "",
            "centered": False,
            "altBackground": False,
        }
    )
    blocks.append(about_from(src["logistics_section"], mailto_cta=True))
    return {"seo": seo_of(src), "blocks": blocks}


def convert_collectivites(src: dict) -> dict:
    return {
        "seo": seo_of(src),
        "blocks": [
            page_header(src["hero"]),
            {
                **cards_from(src["cards"], "services"),
                "eyebrow": "",
                "title": "",
                "lead": "",
                "centered": False,
                "altBackground": False,
                "footerCtaLabel": "Découvrir les retours en images sur le blog",
                "footerCtaHref": "blog/index.html",
            },
            cta_from(src["cta_card"]),
        ],
    }


def convert_contact(src: dict) -> dict:
    card = src["contact_card"]
    about = src["about_section"]
    return {
        "seo": seo_of(src),
        "blocks": [
            page_header(src["hero"]),
            cta_from(
                card,
                {
                    "secondaryCtaLabel": "Écrire sur Instagram",
                    "secondaryCtaHref": "https://www.instagram.com/celinelunakim/",
                    "secondaryCtaExternal": True,
                    "showSocials": True,
                    "emailNote": "Adresse directe :",
                    "zoneNote": "Zone d'intervention : Lyon, Auvergne-Rhône-Alpes & toute la France (sur demande).",
                },
            ),
            about_from(about),
        ],
    }


def enrich_site() -> None:
    site = json.loads(SITE.read_text(encoding="utf-8"))
    site.update(
        {
            "logo": "/assets/img/logo.png",
            "logoAlt": "Logo Céline Lunakim",
            "logoFooter": "/assets/img/logo-footer.png",
            "navAccueil": "Accueil",
            "navAteliers": "Ateliers créatifs",
            "navEvjf": "Evjf & baby shower",
            "navEntreprises": "Entreprises",
            "navCollectivites": "Collectivités",
            "navBlog": "Blog",
            "navContact": "Contact",
            "navBlogFooter": "Blog & actualités",
            "devisButtonLabel": "Demander un devis",
            "blogIndexEyebrow": "Le Journal · 2017–2026",
            "blogIndexTitle": "Blog DIY, ateliers & inspirations",
            "blogIndexLead": "Retrouvez l'intégralité des 188 articles : ateliers créatifs, retours d'événements, tutoriels déco, papier, recettes et illustrations.",
            "blogIndexSeoTitle": "Blog DIY, Ateliers & Inspirations (188 articles) — Céline Lunakim",
            "blogIndexSeoDescription": "Tous les 188 articles du blog de Céline Lunakim (2017–2026) : ateliers créatifs DIY, tutoriels déco, papier, recettes, illustrations et retours d'événements.",
        }
    )
    SITE.write_text(json.dumps(site, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    dump("accueil", convert_accueil(load("accueil")))
    dump("ateliers-creatifs", convert_ateliers(load("ateliers-creatifs")))
    dump("evjf-baby-shower", convert_evjf(load("evjf-baby-shower")))
    dump("entreprises", convert_entreprises(load("entreprises")))
    dump("collectivites", convert_collectivites(load("collectivites")))
    dump("contact", convert_contact(load("contact")))
    enrich_site()
    print("Pages converties en blocs TinaCMS.")


if __name__ == "__main__":
    main()
