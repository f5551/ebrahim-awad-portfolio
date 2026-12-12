# Repository instructions

- Read this file, the README, and the relevant code before editing. Check the current branch and working tree, and preserve existing work. Stop if there is a conflict or a material risk that requires the owner's decision.
- Prioritize the portfolio’s goals and the current phase. Keep changes focused, justify deletions, and add dependencies only when the current work needs them. Introduce GSAP, ScrollTrigger, Three.js, and React Three Fiber alongside the first feature that uses them.
- Keep localized copy in `src/content/`, shared markup in `src/layouts/` and `src/components/`, styling in `src/styles/`, and route entry points in `src/pages/`. Place shared animation logic in `src/animations/` when it is needed.
- Maintain both Arabic and English with correct document language and direction. Use logical CSS properties. Check keyboard navigation and respect reduced-motion preferences when implementing motion.
- Keep secrets and sensitive personal data out of Git. Use verified, approved content for public-facing claims.
- During review, inspect the diff and diagnose root causes. Run `npm run check`, `npm run build`, and `npm test` for foundation or interface changes. Use Lighthouse when changes affect performance, accessibility, or SEO. Report only checks that actually ran and record failures and skipped checks.
