# Ebrahim Awad — Portfolio

Personal portfolio showcasing AI projects, intelligent agents, retrieval-augmented generation (RAG), business automation services, and software development.

Astro builds two homepages (`/` and `/ar/`) and an English and Arabic study for each project (`/work/<slug>/` and `/ar/work/<slug>/`). The EA monogram and palette are under review. Space Grotesk and IBM Plex Sans Arabic are self-hosted under SIL OFL 1.1 (licenses in `public/fonts`).

Visitors can step through six sample scenarios covering document search, agent tools, and automation. These examples use local data, require no keys and make no model calls. Without JavaScript the lab displays complete traces. Contact links lead to Upwork and GitHub. The site has no form backend.

## Setup and development

Use Node.js 24.22.3 and npm 11.19.1. With nvm, run `nvm install` and `nvm use` from the repository root.

Node.js 24.22.3 is an LTS release bundled with npm 11.19.1. Use these versions in the build environment. Serving the static output requires neither Node.js nor npm.

```sh
npm ci
npm run dev
```

The development server prints its local URL. Navigate to `/` or `/ar/`.

In a restricted cloud shell where Astro cannot write to the home directory, run `export ASTRO_TELEMETRY_DISABLED=1` before running the Astro commands. If Astro starts a background development server, stop it with `npm run dev -- stop`.

## Preview and hosting

```sh
npm run build
npm run preview -- --ignore-lock --host 127.0.0.1 --port 4321
```

The review build needs no public URL. When a production domain has been approved, set `SITE_URL` to its HTTPS origin in the build environment. Omit paths, credentials, queries and fragments. This enables canonical links, hreflang alternates, absolute Open Graph URLs, social images, `sitemap.xml` and `robots.txt`. Keep it unset for local reviews. Build with `npm ci --engine-strict` and `npm run build`. Serve `dist/` at the domain root with directory indexes and trailing slashes. Use short cache lifetimes for HTML and immutable caching for hashed assets in `_astro/`. No deployment workflow is configured.

For a release build, export the approved origin in the shell or use the host’s build environment. The Astro config reads `process.env.SITE_URL`. The example below stops if the variable is missing.

```sh
npm ci --engine-strict
SITE_URL="${SITE_URL:?Set the approved HTTPS origin}" npm run build
```

Check that the ten canonical URLs and their English, Arabic and x-default links use the intended origin. Verify `dist/robots.txt`, `dist/sitemap.xml` and the social images before uploading the contents of `dist/`. The Playwright command also builds into `dist/`, so always generate the release build after testing.

## Validation

```sh
npm run check            # Astro and TypeScript diagnostics
npx tsc --noEmit          # Include scripts and tests
npx playwright install chromium
npm test                 # Build the current source, then test a production preview on port 4322
```

Run `npm run build` to generate `dist/` independently of the tests. Playwright rebuilds before starting its preview and requires port 4322 to be free. To use an installed Chromium build, run `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test`.

The suite covers both languages, switching with JavaScript disabled, touch, keyboard access, menu and disclosure controls, lab examples, case links, and all ten routes at 320, 360, 390, 430, 768, 1024 and 1440 CSS pixels. Do not rebuild `dist/` from another process during tests or audits.

```sh
npx playwright install --with-deps chromium firefox webkit
PLAYWRIGHT_ALL_BROWSERS=1 npm test
```

The [Foundation checks](.github/workflows/foundation.yml) workflow runs on pull request creation, updates, reopening and ready-for-review events. Each of the three browser jobs uses `.nvmrc`, runs `npm ci --engine-strict`, checks Astro and TypeScript, installs its browser, then builds and tests a fresh production preview.

### Lighthouse

Run `npm run build`, then `npm run preview -- --ignore-lock --host 127.0.0.1 --port 4321`. In another terminal with Chrome or Chromium installed, run the following commands. Set `CHROME_PATH` to the browser executable if Lighthouse cannot find it.

```sh
mkdir -p lighthouse-report
npm run audit:lighthouse -- http://127.0.0.1:4321/ --chrome-flags=--headless --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=lighthouse-report/en.json
npm run audit:lighthouse -- http://127.0.0.1:4321/ar/ --chrome-flags=--headless --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=lighthouse-report/ar.json
```

For comparisons, alternate routes, run three audits per route on an otherwise idle machine, and record the median and individual reports. Also check a case study by replacing the URL with its route.

### Dependency audit

Run `npm audit` and `npm audit --omit=dev`. The release candidate uses a scoped npm override for `svgo > css-what` 8.1.0, including its use by css-select. SVGO 4.1.0 currently requests version 7, which has no patched 7.x release. The override keeps Astro 7.5.1 and requires the documented Node version. Both audits reported zero findings on 2026-12-14. Revisit the override when SVGO updates its declared range. Check optimized SVG output, run both audits, and repeat the browser matrix when removing it.

[GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) · [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) · [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)

## Project structure

| Path | Responsibility |
| --- | --- |
| `src/pages/` | Locale-specific route entry points |
| `src/layouts/` | Document metadata, language, and direction |
| `src/components/` | Shared Astro and React components |
| `src/content/` | Localized copy, projects and lab scenarios |
| `src/styles/` | Tailwind entry point and shared styles |
| `tests/` | Playwright browser checks |
| `src/assets/projects/` | Original interface screenshots for Astro image processing |
| `src/animations/paths.ts` | Optional WebGL 2 data paths on capable desktops |

### Editing the site

Change the shared CSS variables in `src/styles/global.css` to adjust the visual identity. CSS handles section reveals and navigation feedback. The short WebGL sequence loads when visible, pauses offscreen, and keeps the responsive artwork as a fallback. Reduced-motion users always get the static version.

Add an entry with a unique URL-safe slug, stack, localized challenge, solution and features to `src/content/projects.ts`. Import a real screenshot from `src/assets/projects/`, supply alt text in both languages and use only confirmed project URLs. The grid, case routes, next-project links and production sitemap follow this list. Add the new URL expectations to `tests/projects.spec.ts` and update the project-count assertion in `tests/foundation.spec.ts`.

### Interface sources

| Project | Evidence |
| --- | --- |
| RetailMind AI | [Sample dashboard in the repository](https://github.com/f5551/RetailMind-AI/blob/0830dacebe9c06c670e3ab8d58270a3082ad7eae/docs/audit_ui/screenshots/phase2_dashboard_english_desktop.png) |
| QISO AI | Local capture of the Arabic assistant from [your-rag-capstone](https://github.com/f5551/your-rag-capstone/tree/9bd0b9ef56b8ee7983198d10c3d82ab3ea9f8f78) |
| SmartSupport AI | [Arabic chat in the repository](https://github.com/f5551/smartsupport-ai/blob/e80f144b1b9db43d122e3e3ccd9636d25c8bfbdb/artifacts/ui-dark.jpg) |
| Path to Opportunities | Local capture of the Arabic homepage from [path-to-opportunities](https://github.com/f5551/path-to-opportunities/tree/de41c191bd16aaf6d8c74e6a8d989fdadc949143) |

The browser tests verify outgoing link destinations. Check third-party availability, particularly demo login requirements and sleeping services, before release.
