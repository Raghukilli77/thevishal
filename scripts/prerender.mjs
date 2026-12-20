import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PORTFOLIO_DATA } from '../src/data/portfolio.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildPortfolioMarkup(modeLabel) {
  const { owner, summary, education, skills, projects, experience, certifications, competencies, languages } =
    PORTFOLIO_DATA;

  return `
    <main data-prerendered="${escapeHtml(modeLabel)}">
      <section id="hero">
        <h1>${escapeHtml(owner.name)}</h1>
        <p>${escapeHtml(owner.tagline)}</p>
      </section>
      <section id="about">
        <h2>${escapeHtml(summary.headline)}</h2>
        <p>${escapeHtml(summary.text)}</p>
        <p>Core Competencies: ${escapeHtml(competencies.join(', '))}</p>
        <p>Languages: ${escapeHtml(languages.map((l) => `${l.name} (${l.level})`).join(', '))}</p>
      </section>
      <section id="education">
        <h2>Education</h2>
        ${education
          .map(
            (e) =>
              `<article><h3>${escapeHtml(e.institution)} (${escapeHtml(e.period)})</h3><p>${escapeHtml(
                e.degree
              )}</p><p>${escapeHtml(e.notes)}</p></article>`
          )
          .join('')}
      </section>
      <section id="skills">
        <h2>Skills</h2>
        ${skills
          .map(
            (s) =>
              `<article><h3>${escapeHtml(s.category)}</h3><p>${escapeHtml(s.items.join(', '))}</p></article>`
          )
          .join('')}
      </section>
      <section id="projects">
        <h2>Projects &amp; Case Studies</h2>
        ${projects
          .map(
            (p) =>
              `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.subtitle)}</p><p>${escapeHtml(
                p.problem
              )}</p><p>${escapeHtml(p.approach)}</p><p>${escapeHtml(p.contribution)}</p><p>${escapeHtml(
                p.learning
              )}</p></article>`
          )
          .join('')}
      </section>
      <section id="experience">
        <h2>Experience</h2>
        ${experience
          .map(
            (exp) =>
              `<article><h3>${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)} (${escapeHtml(
                exp.period
              )})</h3><ul>${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul></article>`
          )
          .join('')}
      </section>
      <section id="certifications">
        <h2>Certifications &amp; Activities</h2>
        ${certifications
          .map(
            (c) =>
              `<article><h3>${escapeHtml(c.title)} (${escapeHtml(c.issuer)})</h3>${
                c.detail ? `<p>${escapeHtml(c.detail)}</p>` : ''
              }</article>`
          )
          .join('')}
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <p>Email: <a href="${escapeHtml(owner.emailHref)}">${escapeHtml(owner.email)}</a></p>
        <p>Phone: <a href="${escapeHtml(owner.phoneHref)}">${escapeHtml(owner.phone)}</a></p>
      </section>
    </main>
  `;
}

function run() {
  const baseHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
  const domain = PORTFOLIO_DATA.owner.liveDomain.replace(/\/$/, '');

  const routes = [
    {
      dir: 'classical',
      title: `${PORTFOLIO_DATA.owner.name} — Classical Mode | Digital Marketing Portfolio`,
      canonical: `${domain}/classical`,
      markup: buildPortfolioMarkup('classical'),
    },
    {
      dir: 'anime',
      title: `${PORTFOLIO_DATA.owner.name} — Anime Mode | Virtual City Portfolio`,
      canonical: `${domain}/anime`,
      markup: buildPortfolioMarkup('anime'),
    },
  ];

  for (const route of routes) {
    const targetDir = path.join(distDir, route.dir);
    fs.mkdirSync(targetDir, { recursive: true });

    let html = baseHtml
      .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
      .replace(
        /<link rel="canonical" href=".*?" \/>/,
        `<link rel="canonical" href="${escapeHtml(route.canonical)}" />`
      )
      .replace('<div id="root"></div>', `<div id="root">${route.markup}</div>`);

    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }

  // Auto-generate sitemap.xml
  const today = new Date().toISOString().split('T')[0];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${domain}/</loc>
    <lastmod>${today}</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${domain}/classical</loc>
    <lastmod>${today}</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${domain}/anime</loc>
    <lastmod>${today}</lastmod>
    <priority>0.9</priority>
  </url>
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
  console.log('Prerendered /classical, /anime, and generated dist/sitemap.xml');
}

run();
