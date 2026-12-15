# etreacy.me

The blog, projects, and internet propensity of Eric Treacy, built with
[Eleventy](https://www.11ty.dev) and styled after the mid-century modern work of
Charles and Ray Eames: warm paper, plywood browns, primary-color panels in black
frames, and geometric type.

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
| `src/_data/photos.yaml` | Photo gallery |
| `src/_data/projects.yaml` | Project cards |
| `src/_data/site.js` | Site title, nav, contact details |
| `src/_includes/` | Nunjucks layouts and partials |
| `src/assets/css/eames.css` | The whole stylesheet (palette in `:root`) |
| `static/` | Copied as-is to the site root (images, favicon, `/admin`) |

Fonts (Jost and Libre Baskerville) are self-hosted from npm packages, so the site
makes no third-party requests. An RSS feed is built at `/feed.xml` and a sitemap at
`/sitemap.xml`.

## Deploy

Both `vercel.json` and `netlify.toml` are included: each builds with `npm run build` and publishes `_site/`. On Vercel, import the repo at vercel.com/new; the settings are picked up automatically.
