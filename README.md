# Ebrahim Awad — Portfolio

Personal portfolio showcasing AI projects, intelligent agents, retrieval-augmented generation (RAG), business automation services, and software development.

The foundation provides static pages in English (`/`, LTR) and Arabic (`/ar/`, RTL). Visual identity, portfolio content, animation, and 3D are planned for later phases.

## Setup and development

Use Node.js 24.22.3 and npm 11.19.1. With nvm, run `nvm install` and `nvm use` from the repository root.

```sh
npm ci
npm run dev
```

The development server prints its local URL. Navigate to `/` or `/ar/`.

In a restricted cloud shell where Astro cannot write to the home directory, run `export ASTRO_TELEMETRY_DISABLED=1` before running the Astro commands. If Astro starts a background development server, stop it with `npm run dev -- stop`.

## Validation

```sh
npm run check            # Astro and TypeScript diagnostics
npm run build            # Generate both language routes in dist/
npx playwright install chromium
npm test                 # Start a local production preview on port 4322 and test it
```

To use an installed Chromium build, run `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test`. The browser tests cover both routes, document language, layout direction, and navigation with JavaScript disabled.

For a local Lighthouse audit of the build, run `npm run preview -- --host 127.0.0.1 --port 4321` in one terminal. In another terminal with Chrome or Chromium installed, run the following commands. Set `CHROME_PATH` to the browser executable if Lighthouse cannot find it.

```sh
mkdir -p lighthouse-report
npm run audit:lighthouse -- http://127.0.0.1:4321/ --chrome-flags=--headless --only-categories=performance,accessibility,seo --output=json --output-path=lighthouse-report/en.json
npm run audit:lighthouse -- http://127.0.0.1:4321/ar/ --chrome-flags=--headless --only-categories=performance,accessibility,seo --output=json --output-path=lighthouse-report/ar.json
```

## Project structure

| Path | Responsibility |
| --- | --- |
| `src/pages/` | Locale-specific route entry points |
| `src/layouts/` | Document metadata, language, and direction |
| `src/components/` | Shared Astro and React components |
| `src/content/` | Localized copy |
| `src/styles/` | Tailwind entry point and shared styles |
| `tests/` | Playwright browser checks |

Add shared animation code under `src/animations/` when the first animated feature is implemented. Install GSAP, ScrollTrigger (included with GSAP), Three.js, or React Three Fiber when a feature requires them.
