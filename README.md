# Vishal Bondu — Digital Marketing Portfolio

A dual-experience portfolio for Vishal Bondu, a BBA Digital Marketing student and marketing strategist. The project presents one portfolio in two visual worlds: a refined classical editorial experience and an immersive anime-inspired virtual city.

**Live site:** https://vishalbondu.netlify.app/

## Experiences

- **World selection:** Cinematic intro sequence with two selectable presentation modes.
- **Classical mode:** `/classical` — polished editorial portfolio for traditional viewing.
- **Anime mode:** `/anime` — interactive virtual-city portfolio experience.
- **Shared content:** Both modes are rendered from one portfolio data source.
- **Resume:** Downloadable resume available from the portfolio.
- **Accessibility:** Reduced-motion support and keyboard-friendly navigation.

## Tech Stack

- React 19
- Vite 6
- React Router DOM 7
- Framer Motion
- Three.js
- Lucide React
- Web Audio API

## Project Structure

```text
src/
├── App.jsx                 # Routes, mode switching, transitions
├── main.jsx                # React entry point
├── audio/                  # Synthesized sound and haptic controls
├── components/             # Shared UI components
├── data/portfolio.js       # Central portfolio content
├── hooks/                  # Routing, motion, and scroll helpers
├── intro/                  # Cinematic world-selection sequence
├── modes/
│   ├── classical/          # Classical portfolio experience
│   └── anime/              # Anime virtual-city experience
└── styles/                 # Global and mode-specific styling

public/
├── anime/                  # Anime portraits and artwork
├── audio/                  # Optional public audio assets
├── resume/                 # Resume PDF
├── manifest.webmanifest
├── og-preview.svg
└── robots.txt

scripts/
└── prerender.mjs           # Generates route HTML and sitemap
```

## Local Development

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Production Build

```bash
npm run build
npm run preview
```

The build command:

1. Creates an optimized Vite build in `dist/`.
2. Prerenders `/classical` and `/anime` from the central portfolio data.
3. Generates `dist/sitemap.xml`.

## Editing Portfolio Content

Update all portfolio copy and data in:

```text
src/data/portfolio.js
```

This file controls:

- About and summary content
- Education
- Skills
- Projects and case studies
- Work experience
- Certifications
- Languages and competencies
- Contact details
- Live domain
- Social links

Both presentation modes consume this same source of truth.

## Replacing Project Assets

### Resume

Replace:

```text
public/resume/Vishal_Bondu_Resume.pdf
```

Keep the filename or update `resume.fileUrl` and `resume.fileName` in `src/data/portfolio.js`.

### Audio

`src/audio/soundManager.js` synthesizes interface sounds with the Web Audio API and disables audio by default.

To use external audio files, replace the synthesizer calls with `new Audio('/audio/your-file.mp3')` and place assets in `public/audio/`.

### Anime Artwork

Replace the artwork in `public/anime/`:

- `vishal-avatar.jpg`
- `companion-avatar.jpg`
- `red-mascot.jpg`

## SEO and Prerendering

The project includes:

- Route-specific titles and canonical URLs
- Open Graph and Twitter metadata
- JSON-LD person structured data
- A generated XML sitemap
- Static prerendered HTML for `/`, `/classical`, and `/anime`
- Netlify SPA redirect rules

Domain configuration is stored in:

- `src/data/portfolio.js` — `owner.liveDomain`
- `index.html` — canonical, Open Graph, Twitter, and JSON-LD URLs
- `public/robots.txt`

Before deployment, replace the placeholder Google Search Console verification token in `index.html` and update the domain in each relevant location.

## Deployment

The repository is configured for Netlify through `netlify.toml` and `public/_redirects`.

- Build command: `npm run build`
- Publish directory: `dist`

Push to the connected branch and Netlify will build and publish the portfolio.
