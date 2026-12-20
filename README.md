# Vishal Bondu — "One Identity. Two Worlds."

Dual-experience BBA Digital Marketing portfolio featuring a cinematic opening sequence and two complete visual worlds (**01. Classical Mode** and **02. Anime Mode — The Virtual City**) powered by a single source of truth.

## Tech Stack
- **React 19 + Vite**
- **Framer Motion** (cinematic timeline, scroll reveals, mode transitions)
- **React Router DOM** (`/`, `/classical`, `/anime`)
- **Lucide React** (crisp UI icons)
- **Web Audio API** (`src/audio/soundManager.js` — zero external audio dependencies, OFF by default)

---

## Local Development

```bash
npm install
npm run dev
```

Build for production (runs Vite build + static HTML prerendering for `/classical` and `/anime` + `sitemap.xml` generation):

```bash
npm run build
npm run preview
```

---

## Editing Portfolio Content

All portfolio copy, education, skills, experience, projects, certifications, and contact details live in **one file**:

- [`src/data/portfolio.js`](src/data/portfolio.js)

Both Classical Mode and Anime Mode render from this file. Update `liveDomain`, `socials`, or the `future-project-slot` placeholder inside `src/data/portfolio.js` whenever needed.

---

## Replacing Audio, Resume, & Artwork

- **Audio & Haptics:** [`src/audio/soundManager.js`](src/audio/soundManager.js) synthesizes clicks, navigation blips, mode transitions, and ambient drones via the Web Audio API. To swap in custom `.mp3`/`.ogg` files, replace the synthesizer methods in `SoundManager` with `new Audio('/audio/your-file.mp3')`.
- **Resume PDF:** Replace `public/resume/Vishal_Bondu_Resume.pdf`.
- **Anime Artwork:** Original generated portraits and mascot live in `public/anime/`:
  - `public/anime/vishal-avatar.jpg`
  - `public/anime/companion-avatar.jpg`
  - `public/anime/red-mascot.jpg`

---

## Deploying to Netlify

The repository includes [`netlify.toml`](netlify.toml) and [`public/_redirects`](public/_redirects):

1. Push the project to a GitHub repository.
2. Connect the repository in **Netlify** → **Add new site**.
3. Confirm build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy.

### Custom Domain Setup
1. In Netlify: **Domain management** → **Add a domain**.
2. Point your registrar's DNS (`A` / `CNAME`) to Netlify as instructed.
3. Update `liveDomain` in `src/data/portfolio.js`, `canonical` / `og:url` in `index.html`, and `public/robots.txt` to your custom domain.

---

## Google Search Console & Indexing

1. Open [Google Search Console](https://search.google.com/search-console) and add your site property.
2. Choose **HTML tag** verification, copy the `content="..."` token, and replace `REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_CODE` in [`index.html`](index.html).
3. Rebuild and redeploy, then click **Verify** in Search Console.
4. Submit your sitemap URL: `https://<your-domain>/sitemap.xml`.
5. Use **URL Inspection** to request indexing for `/`, `/classical`, and `/anime`.
