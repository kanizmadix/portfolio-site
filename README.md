# Kanishk S — Portfolio

Next.js 16 · Tailwind CSS v4 · Framer Motion · TypeScript

## Live Site

**https://kanizmadix.github.io/portfolio-site/**

The portfolio is statically exported and deployed to GitHub Pages from `main` through `.github/workflows/deploy.yml`. Project cards link to each project’s live showcase or source repository.

## Dev

```bash
npm install
npm run dev   # http://localhost:3000
```

## Swapping your photo

The cover uses `public/kanishk.webp`. Update the portrait and its alt text in `sections/Hero.tsx`, and update `public/og.png` for social sharing.

## Editing your content

Edit `data/portfolio.ts` to update professional details, projects, publications, experience, education and credentials. The editorial view, search index and downloadable résumé use this file. The production build regenerates the static résumé, sitemap and crawler files.

## Release checks

```bash
npm run lint
npx tsc --noEmit
GITHUB_PAGES=true npm run build
```

The Pages workflow builds the static export with the `/portfolio-site` base path. The header switches between Editorial, Paper and Terminal views. In Editorial, open search from the header or with Cmd/Ctrl+K.
