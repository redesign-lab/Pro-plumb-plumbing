# Pro Plumb Plumbing & Heating Ltd — Business Website

A premium, single-page business website concept for **Pro Plumb Plumbing & Heating Limited**,
a director-led plumbing and heating contractor based in Lowestoft, Suffolk, working across
Norfolk and Suffolk ( Norwich · Ipswich · Lowestoft ).

Built as a **zero-to-one brand & website project**: original logo treatment (vector-traced from
the company's supplied logo), brand colour palette sampled from the logo, and fully custom
frontend code.

## Tech

- Plain **HTML5 + CSS3 + vanilla JavaScript** — no frameworks, no build step, no backend.
- Self-hosted fonts (Oswald + Inter, latin subsets via Fontsource) — no CDN dependencies.
- Mobile-first responsive design, tested down to 360px.
- GitHub Pages compatible: relative paths only, `index.html` at repository root, `.nojekyll` included.

## Project structure

```text
├── index.html              # Homepage (single page, anchor navigation)
├── .nojekyll               # GitHub Pages: disable Jekyll processing
├── assets/
│   ├── fonts/              # Self-hosted woff2 (Oswald 500/600/700, Inter 400–800)
│   ├── images/             # Website photography (AI-generated, brand-composited)
│   ├── logo/               # Logo suite (SVG + PNG rasters, light/knockout/favicon)
│   └── icons/              # Reserved for future icon assets
├── css/
│   └── style.css           # Design tokens + all component/section styles
└── js/
    └── script.js           # Mobile menu, scroll reveals, nav state, form handling
```

## Brand

| Token            | Value                                              |
| ---------------- | -------------------------------------------------- |
| Primary (navy)   | `#0F3A80` — sampled from the company logo           |
| Deep navy        | `#0A2A5E` / `#081F45` (sections, footer)            |
| Secondary (teal) | `#2C7186` · `#5C8CA5` · `#85B9C4` (logo swoosh)     |
| Accent (red)     | `#D8102E` (logo banner / CTA buttons)               |
| Display font     | Oswald (condensed, trade-industrial)                |
| Body font        | Inter                                               |

### Logo assets (`assets/logo/`)

- `logo-primary.svg/.png` — wordmark + tap icon + droplet, transparent background (header, light surfaces)
- `logo-full.svg/.png` — complete lockup with the "Plumbing & Heating Ltd" banner (light surfaces)
- `logo-knockout.svg/.png` — single-colour white version for dark footers/hero surfaces
- `favicon.svg`, `favicon-64.png`, `apple-touch-icon.png`

The vector logos were traced from the company's supplied raster logo; the tagline is typeset
with the bundled Oswald font, so spelling is exact at every size.

## Content accuracy

All business facts on the page come from public records or the company's own published
activity (Companies House 11583881; the director's LinkedIn posts). No fake reviews,
statistics, certifications or contact details are used. Because no public phone number or
email address exists for the company, the site deliberately omits invented `tel:`/`mailto:`
links; the enquiry form is clearly labelled as a concept demo (it does not pretend to send).

## Demo directives

- `<meta name="robots" content="noindex, nofollow">` is set in `index.html` so the concept
  site does not compete with an official website in search results. **Remove this tag when
  the site is launched for real.**
- The contact form shows an honest "not connected" notice instead of a fake success message.

## Local preview

Any static server works, e.g.:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Deployment (GitHub Pages)

The repository is Pages-ready from the root:

1. Push to the default branch.
2. **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`.**
3. The site publishes at `https://<user>.github.io/<repo>/`.

## Company details (public record)

- **Registered name:** Pro Plumb Plumbing & Heating Limited
- **Company no.:** 11583881 (incorporated 24 September 2018, England & Wales)
- **Registered office:** 84 Edgerton Road, Lowestoft, Suffolk, NR33 9BH
- **Directors:** Danny Barbor, Carl Pitts
- **Industry:** Plumbing, heat and air-conditioning installation (SIC 43220)