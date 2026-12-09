// Runs after `vite build`. The site is a single-page app, so without this every
// URL would ship the same <head>. This writes:
//   dist/<page>/index.html  one file per page (including every service and project
//                           page) with its own title, description, canonical URL,
//                           sharing tags, structured data and a plain-text summary
//   dist/sitemap.xml, dist/robots.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { OG_IMAGE, SITE_NAME, SITE_URL, canonical, pages, schemasFor } from '../src/seo.mjs'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

for (const marker of ['<!--seo-->', '<div id="root"></div>']) {
  if (!template.includes(marker)) throw new Error(`seo-build: index.html is missing ${marker}`)
}

const links = Object.entries(pages)
  .filter(([, page]) => page.index !== false)
  .map(([path, page]) => `<a href="${path}">${escape(page.label ?? (path === '/' ? 'Home' : path[1].toUpperCase() + path.slice(2)))}</a>`)
  .join(' · ')

function render(path, page) {
  const url = canonical(path)
  const schemas = schemasFor(path)
  const image = page.image ?? OG_IMAGE
  const head = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<meta name="robots" content="${page.index === false ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="${page.image ? 750 : 630}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(page.title)}" />`,
    `<meta name="twitter:description" content="${escape(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ')

  // Readable without JavaScript; React replaces it as soon as the app starts.
  const body = [
    `<h1>${escape(page.heading)}</h1>`,
    ...page.summary.map((line) => `<p>${escape(line)}</p>`),
    `<nav>${links}</nav>`,
  ].join('')

  return template.replace('<!--seo-->', head).replace('<div id="root"></div>', `<div id="root"><div class="prerender">${body}</div></div>`)
}

for (const [path, page] of Object.entries(pages)) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, render(path, page))
}

// Unknown addresses fall back to this file (see vercel.json); it must not be indexed.
writeFileSync(
  join(dist, '404.html'),
  template
    .replace('<!--seo-->', `<title>Page not found — ${SITE_NAME}</title>\n    <meta name="robots" content="noindex" />`)
    .replace('<div id="root"></div>', '<div id="root"><h1>Page not found</h1><p><a href="/">Back to home</a></p></div>'),
)

const today = new Date().toISOString().slice(0, 10)
const urls = Object.entries(pages)
  .filter(([, page]) => page.index !== false)
  .map(([path, page]) => `  <url><loc>${canonical(path)}</loc><lastmod>${today}</lastmod><priority>${page.priority}</priority></url>`)
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

console.log(`seo-build: wrote ${Object.keys(pages).length} pages, 404.html, sitemap.xml (${urls.length} URLs) and robots.txt`)
