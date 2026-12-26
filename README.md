# etreacy.me

The blog, projects, and internet propensity of Eric Treacy, built with
[Eleventy](https://www.11ty.dev). The design is deliberately simple: one column,
system fonts, years in the margin, light and dark modes (system by default, with a footer switch), and one small starburst.

## Run it

**In a GitHub Codespace:** on GitHub, click Code → Codespaces → Create codespace on main.
It installs everything and starts the dev server; the site opens in a preview tab on port 8080.

**Locally:**

Requires Node 20 or newer.

```bash
npm install
npm run dev     # http://localhost:8080, rebuilds on save
npm run build   # writes the site to _site/
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/index.md` | Home page text (layout `home.njk`) |
| `src/about.md`, `src/projects.md`, `src/reading.md`, `src/photos.md` | Section pages |
| `src/writing/*.md` | Posts. URLs are `/writing/YYYY/MM/slugified-title/`; `draft: true` hides a post |
| `src/_data/library.yaml` | Reading list (`status: read` or `reading`) |
| `src/_data/photos.yaml` | Photo gallery (the one marked `featured: true` is on the home page) |
| `src/_data/projects.yaml` | Project list |
| `src/_data/site.js` | Site title, nav, contact details |
| `src/_includes/` | Nunjucks layouts and partials |
| `src/assets/css/style.css` | The whole stylesheet (colors in `:root`) |
| `static/` | Copied as-is to the site root (images, favicon, `/admin`) |

It uses system fonts and makes no third-party requests. An RSS feed is built at `/feed.xml` and a sitemap at
`/sitemap.xml`.

## Deploy

Both `vercel.json` and `netlify.toml` are included: each builds with `npm run build` and publishes `_site/`. On Vercel, import the repo at vercel.com/new; the settings are picked up automatically.
