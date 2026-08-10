# Why this WordPress dump cannot give you the landing page copy

## Short answer

**Page copy lives in the database. This dump is files only.**

## What WordPress stores where

| Thing | Where it lives | In your dump? |
|-------|----------------|---------------|
| Themes (Avante, etc.) | `wp-content/themes/` | Yes |
| Plugins (Elementor, etc.) | `wp-content/plugins/` | Yes |
| Uploaded images/PDFs | `wp-content/uploads/` | Partially (media folders exist) |
| **Page & post text** | MySQL `wp_posts` | **No** |
| **Elementor layouts & copy** | MySQL `wp_postmeta` → `_elementor_data` | **No** |
| Menus (as data) | MySQL `wp_terms` / `wp_posts` | **No** |
| Site settings / homepage ID | MySQL `wp_options` | **No** |
| DB backup | `.sql` or All-in-One `.wpress` | **Missing** |

Your pages were built in **Elementor**. The readable paragraphs and headlines are not in PHP templates — they are JSON inside the database. Without a SQL/WPRESS restore, WordPress has a shell with empty pages.

## What we did instead

Scraped the last archived HTML of https://www.medicongroupindia.com/ from the Wayback Machine and extracted copy into:

- `docs/site-copy/ALL-PAGES-COPY.md` — everything in one file
- `docs/site-copy/*.md` — one file per page
- `docs/site-copy/all-pages.json` — structured JSON
- `docs/landing-page-copy-reference.md` — homepage focused
- `docs/navigation-reference.md` — full nav map

## If you find a real backup later

Look for any of:

- `*.sql` / `*.sql.gz`
- `wp-content/ai1wm-backups/*.wpress`
- cPanel “Backup” / “phpMyAdmin export”
- Hostinger / Hostinger file manager DB export

Import that into a local WordPress + this file tree, and you get the original Elementor site back editable.
