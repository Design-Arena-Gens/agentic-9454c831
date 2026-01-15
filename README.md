# Beginner Bot Builder Guide

A single-page Next.js app that walks absolute beginners through planning, building, and deploying their first chatbot. It focuses on a practical, web-friendly tech stack so you can ship quickly and host on Vercel.

## Requirements

- Node.js 18.17+ (Next.js 14 support window)
- npm 9+

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000 to read the guide locally while you build.

## Production build

```bash
npm run build
npm start
```

## Linting

```bash
npm run lint
```

## Deploying to Vercel

1. Commit the project to a Git repository (GitHub recommended).
2. Create a new Vercel project and import the repo.
3. Set any runtime secrets (e.g. `OPENAI_API_KEY`) under *Settings → Environment Variables*.
4. Deploy—Vercel will run `npm run build` automatically.

## Project layout

```
app/            # App Router pages and global styles
public/         # Static assets
package.json    # Scripts and dependencies
```

The landing page content lives in `app/page.tsx` and is fully static, so it can be exported or cached globally with zero configuration.
