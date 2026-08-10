# Medicon Group — Navigation Reference

Complete navigation map scraped for future site/landing revamps.

**Source:** Wayback Machine snapshot — 20 Jan 2025  
**Site:** https://www.medicongroupindia.com/  
**Homepage Elementor page ID:** 4074  
**Machine-readable dump:** [`navigation-scrape.json`](./navigation-scrape.json)

Desktop, mobile, and secondary menus share the same structure (WordPress “Main Menu”).

---

## Primary Navigation (Desktop / Mobile / Secondary)

| Label | URL | Notes |
|-------|-----|-------|
| Home | `/` | |
| About Medicon | `/about-medicon/` | |
| Solutions | `#` | Parent only — opens dropdown |
| → TPA Desk Management | `/tpa-desk-management/` | |
| → Hospital Empanelment | `/hospital-empanelment/` | |
| → Payment Recovery | `/payment-recovery/` | |
| → Claim & Debt Management | `/claim-and-debt-management/` | |
| → Corporate Health Management | `/corporate-health-management/` | |
| Consultations | `#` | Parent only — opens dropdown |
| → Hospital Performance Transformation | `/hospital-performance-transformation/` | |
| → Hospital Accreditation | `/hospital-accreditation-consulting/` | Nav label shorter than slug |
| → Hospital Business Development | `/hospital-business-development/` | |
| → Medico Legal Consultation | `/medico-legal/` | |
| → Hospital Recruitment | `/hospital-recruitment/` | |
| Contact Us | `/contact-2/` | Live contact page uses `contact-2` slug |

### Hierarchy (tree)

```
Home
About Medicon
Solutions
├── TPA Desk Management
├── Hospital Empanelment
├── Payment Recovery
├── Claim & Debt Management
└── Corporate Health Management
Consultations
├── Hospital Performance Transformation
├── Hospital Accreditation
├── Hospital Business Development
├── Medico Legal Consultation
└── Hospital Recruitment
Contact Us
```

### WordPress menu item IDs (from mobile menu)

| Label | Menu item ID |
|-------|--------------|
| Home | `menu-item-6304` |
| About Medicon | `menu-item-5535` |
| Solutions | `menu-item-6900` |
| TPA Desk Management | `menu-item-6901` |
| Hospital Empanelment | `menu-item-7083` |
| Payment Recovery | `menu-item-7126` |
| Claim & Debt Management | `menu-item-7127` |
| Corporate Health Management | `menu-item-7124` |
| Consultations | `menu-item-7190` |
| Hospital Performance Transformation | `menu-item-7362` |
| Hospital Accreditation | `menu-item-7289` |
| Hospital Business Development | `menu-item-7329` |
| Medico Legal Consultation | `menu-item-7125` |
| Hospital Recruitment | `menu-item-7258` |
| Contact Us | `menu-item-5881` |

### HTML menu containers

| Context | Element ID | Location |
|---------|------------|----------|
| Desktop header | `nav_menu17` | Elementor header — Avante navigation widget |
| Mobile slide-out | `mobile_main_menu` | `.mobile-menu-wrapper` |
| Secondary copy | `nav_menu13` | Same structure as main menu |

---

## Header Utility Bar

Contacts and CTAs outside the main menu.

| Label | URL |
|-------|-----|
| +91-7777000560 | `tel:+917777000560` |
| corpoffice@medicongroupindia.com | `mailto:corpoffice@medicongroupindia.com` |
| prashant@medicongroupindia.com | `mailto:prashant@medicongroupindia.com` |
| Hospital Login | `https://digiclaim.in/` |
| Hospital Login (legacy) | `http://65.0.235.150/` |

---

## Social Links

| Network | URL |
|---------|-----|
| LinkedIn | https://www.linkedin.com/company/mediconconsultants/ |
| Instagram | https://www.instagram.com/medicongroupofficial/ |
| Facebook | https://www.facebook.com/medicongroupofficial |

---

## Footer / Extra Links

| Label | URL |
|-------|-----|
| FAQ | `/faq/` |
| Phone / emails | Same as header utility |
| Social | Same as social links above |

---

## Related Content Pages (sitemap, not always in nav)

These appeared in the WordPress page sitemap and relate to Medicon services/content (theme demo pages omitted).

| Page | URL |
|------|-----|
| Homepage | `/` |
| TPA Desk Management | `/tpa-desk-management/` |
| NABH Accreditation | `/nabh-accreditation/` |
| Hospital Empanelment | `/hospital-empanelment/` |
| Claim & Debt Management | `/claim-and-debt-management/` |
| Payment Recovery | `/payment-recovery/` |
| Medico Legal | `/medico-legal/` |
| Corporate Health Management | `/corporate-health-management/` |
| Hospital Marketing | `/hospital-marketing/` |
| Hospital Accreditation Consulting | `/hospital-accreditation-consulting/` |
| Hospital Performance Transformation | `/hospital-performance-transformation/` |
| Hospital Business Development | `/hospital-business-development/` |
| Hospital Recruitment | `/hospital-recruitment/` |
| About Medicon | `/about-medicon/` |
| Contact | `/contact-2/` |
| FAQ | `/faq/` |

---

## Revamp Notes

- **Solutions** and **Consultations** are `#` parents — recreate as dropdown groups, not pages.
- Contact lives at `/contact-2/` (not `/contact/`).
- Nav label “Hospital Accreditation” maps to slug `/hospital-accreditation-consulting/`; sitemap also has `/nabh-accreditation/` (related, may be older/alternate).
- `/hospital-marketing/` exists in sitemap but is **not** in the primary nav.
- Two Hospital Login destinations exist (`digiclaim.in` + legacy IP) — confirm which to keep.
- Desktop/mobile/secondary menus are identical in structure; maintain one source of truth.
