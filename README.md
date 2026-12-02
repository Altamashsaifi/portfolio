<p>
  <img src="public/logo.svg" width="56" alt="Altamash Saifi Logo" />
</p>

# Altamash Saifi — Portfolio

Minimal static developer portfolio live at **[altmsh.me](https://altmsh.me)**.

## Highlights

- **Minimal Editorial Aesthetic**: Warm off-white paper canvas (`#f8f6f0`) with a subtle SVG grain overlay and asymmetric left-aligned layout.
- **Custom Typography**:
  - **Absans** (`Absans-Regular.woff2`) for the display name
  - **Curto Serif Italic** (`CurtoSerif-Italic`) for the editorial intro
  - **Plus Jakarta Sans** & **Geist Mono** for body text, labels, and tags
- **Icons**: UI icons powered by [`reicon-react`](https://reicon.dev) (`reicon.dev`) alongside custom-matched SVG marks.
- **Projects Showcase**: Horizontal project selector (`UniGive`, `Auraly`, `LingoPop`, `LuminaLab*`) that expands inline details, highlights, tech stack, and repository/live links on click.
- **SEO & Metadata**: Open Graph & Twitter Card tags with uncompressed `og-image.webp` (`1024×576`), `apple-touch-icon.png` (`180×180`), Schema.org JSON-LD (`Person` & `WebSite`), `robots.txt`, and `sitemap.xml`.

## Stack

- **Framework**: React 19 + Vite 8
- **Icons**: `reicon-react`
- **Linting**: `oxlint`
- **Styling**: Pure CSS (`src/index.css`)

## Project Structure

```text
├── index.html                 # HTML entry, SEO meta tags, JSON-LD, fallback H1
├── public/
│   ├── fonts/                 # Self-hosted Absans & Curto Serif webfonts
│   ├── apple-touch-icon.png   # 180x180 PNG touch icon
│   ├── logo.svg               # Brand SVG logo mark
│   ├── og-image.webp          # Uncompressed 1024x576 Open Graph preview
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── App.jsx                # Page layout, projects data, skills, footer
    ├── index.css              # Paper theme, typography, responsive layout
    ├── main.jsx               # React entry point
    └── components/
        └── Icons.jsx          # Reicon exports, social icons, and LogoMark SVG
```

## Local Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle to `dist/`
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview production build locally
