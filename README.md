# Ebrahim Awad — Portfolio

Personal portfolio showcasing AI projects, intelligent agents, retrieval-augmented generation (RAG), business automation services, and software development.

The foundation provides static pages in English (`/`, LTR) and Arabic (`/ar/`, RTL). The first visual prototype uses self-hosted Space Grotesk and IBM Plex Sans Arabic under SIL OFL 1.1 (licenses in public/fonts). The project concepts and EA monogram are provisional.

## Setup and development

Use Node.js 24.22.3 and npm 11.19.1. With nvm, run `nvm install` and `nvm use` from the repository root.

Node.js 24.22.3 is an LTS release bundled with npm 11.19.1. Use these versions in the build environment. Deploy the generated `dist/` directory to a static host; serving it requires neither Node.js nor npm.

```sh
npm ci
npm run dev
```

The development server prints its local URL. Navigate to `/` or `/ar/`.

In a restricted cloud shell where Astro cannot write to the home directory, run `export ASTRO_TELEMETRY_DISABLED=1` before running the Astro commands. If Astro starts a background development server, stop it with `npm run dev -- stop`.

## Validation

```sh
npm run check            # Astro and TypeScript diagnostics
npx playwright install chromium
npm test                 # Build the current source, then test a production preview on port 4322
```

Run `npm run build` to generate `dist/` independently of the tests. Playwright rebuilds before starting its preview and requires port 4322 to be free. To use an installed Chromium build, run `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test`.

The browser tests cover language and layout direction, a language switch with JavaScript disabled, touch navigation and horizontal overflow at 320 and 390 CSS pixels, and keyboard focus and activation in both languages.

On pull request open, update, reopen, or ready-for-review events, the [Foundation checks](.github/workflows/foundation.yml) workflow installs dependencies with `npm ci --engine-strict` using `.nvmrc`, checks Astro and TypeScript, installs Chromium, and runs the build and Playwright suite through `npm test`.

### Lighthouse

Run `npm run build`, then `npm run preview -- --ignore-lock --host 127.0.0.1 --port 4321`. In another terminal with Chrome or Chromium installed, run the following commands. Set `CHROME_PATH` to the browser executable if Lighthouse cannot find it.

```sh
mkdir -p lighthouse-report
npm run audit:lighthouse -- http://127.0.0.1:4321/ --chrome-flags=--headless --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=lighthouse-report/en.json
npm run audit:lighthouse -- http://127.0.0.1:4321/ar/ --chrome-flags=--headless --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=lighthouse-report/ar.json
```

Phase 1.1 local mobile baseline on 2026-12-12, using Lighthouse 13.8.0 and Chromium 156 against the production build:

| Route | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 96 | 100 |
| `/ar/` | 100 | 100 | 96 | 100 |

Both pages measured 0.8 s LCP, 0 ms total blocking time, and 0 layout shift. The best practices deduction comes from the browser's request for `/favicon.ico` returning 404. The site icon belongs to the visual identity phase.

### Dependency audit

Run `npm audit` for the full dependency tree and `npm audit --omit=dev` for production dependencies. On 2026-12-12, both runs reported four moderate package entries and zero low, high, or critical entries. The affected chain is Astro → SVGO → `css-select` and `css-what`. The underlying advisories are in `css-what` 7.0.0. [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) · [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) · [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)

The suggested automatic fix would downgrade Astro from 7.5.1 to 5.15.9. Phase 1.1 retains the current dependency tree pending a compatible upstream fix. The affected packages are in the production dependency tree used to build the site, and hosting serves the generated static files.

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
