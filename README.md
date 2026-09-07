# cv.lucasahou.com

Personal resume website for Lucas Ahou, hosted at [cv.lucasahou.com](https://cv.lucasahou.com).

## Stack

- **[Astro](https://astro.build)** — static site generator; builds to pure HTML with zero client JS by default
- **[Tailwind CSS v4](https://tailwindcss.com)** — utility-first styling via the Vite plugin
- **GitHub Pages** — hosting, deployed automatically via GitHub Actions on every push to `main`

## Repo structure

```
/
├── latex/              # LaTeX source for the resume (resume.tex, resume.pdf, etc.)
├── public/
│   ├── CNAME           # Custom domain (cv.lucasahou.com)
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── resume.pdf      # PDF served at /resume.pdf (add when ready)
├── src/
│   ├── pages/
│   │   └── index.astro # The single resume page
│   └── styles/
│       └── global.css  # Tailwind import + global styles
├── astro.config.mjs    # Astro config (site URL, Tailwind plugin)
└── .github/workflows/
    └── deploy.yml      # CI/CD: build → deploy to GitHub Pages
```

## Local development

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # build to ./dist/
npm run preview    # preview the build locally
```

## Updating the resume

**Edit content** — modify `src/pages/index.astro`. The page is plain Astro/HTML with Tailwind classes; no framework or router involved.

**Update the PDF** — replace `public/resume.pdf`. It will be served at `https://cv.lucasahou.com/resume.pdf`.

**Update the LaTeX source** — edit `latex/resume.tex`, then recompile and copy the output PDF to `public/resume.pdf`.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`), which:
1. Installs dependencies (`npm ci`)
2. Builds the site (`npm run build` → `./dist/`)
3. Deploys `./dist/` to GitHub Pages

GitHub Pages is configured to use the **GitHub Actions** source (repo Settings → Pages). The custom domain is set via `public/CNAME`.

## SEO

- `<link rel="canonical">` and OpenGraph tags are in `src/pages/index.astro`
- `public/sitemap.xml` lists the single homepage URL (no `#` fragment — Astro uses real URLs)
- `public/robots.txt` allows all crawlers and references the sitemap
- After deploying a new version, go to [Google Search Console](https://search.google.com/search-console) → URL Inspection → Request Indexing
