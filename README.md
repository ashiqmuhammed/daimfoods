# Daim Foods — Independent Website Codebase

- **Production Domain:** `https://daimfoods.com`
- **Parent Group:** RiverStone Ventures Company (`https://riverstone-ventures.com`)
- **Architecture:** 100% standalone static HTML5 / CSS3 / Vanilla JS (independent repo & deployment)
- **Languages:** English (LTR) + Arabic (RTL)

## Structure
- `index.html` — Home (Saudi Made hero, 4 products, 4 distribution channels)
- `about.html` — About & Team
- `products.html` — Product catalog (Amazon link placeholders ready to swap)
- `contact.html` — Wholesale/HORECA inquiry form + integrated RiverStone Ventures Group Office (`#rvc-corporate`)
- `404.html` — Branded error page
- `assets/css/styles.css`, `assets/js/app.js`, `assets/images/`, `assets/favicons/`
- `sitemap.xml`, `robots.txt`, `llms.txt`

## Post-Launch Notes
- Replace `[data-amazon-placeholder]` buttons with live Amazon product URLs once available.
- Connect `#dfContactForm` to your preferred form backend routing group inquiries to `inquiry@riverstonev.com`.
- Enforce HTTPS/SSL, submit `sitemap.xml` in Google Search Console, and test OG previews on Facebook/WhatsApp/X.
