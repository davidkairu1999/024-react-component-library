# Verification — 2026-12-02

Local environment: existing Node 24.22.3, npm 10.9.2, macOS ARM 64. Chromium 1255 installed in an ignored Project 100 workspace cache. GitHub Actions repeats the clean installation and production-browser checks on Linux.

| Check | Actual result |
| --- | --- |
| `npm ci` | Passed, 207 installed packages |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed, strict TypeScript |
| `npm test` | 9 tests passed in 2 files |
| V 8 coverage | Statements 69.07% (67/97), branches 72.28% (60/83), functions 72.97% (27/37), lines 68.47% (63/92) |
| `npm run build` | Passed, gallery plus ESM/CSS/declarations library |
| `npm run test:e 2e` | 5 Chromium tests passed |
| `npm run test:consumer` | Packed library installed via clean fixture lockfile; fixture TypeScript and Vite production build passed |
| `npm audit` | 0 vulnerabilities |
| axe scans | 0 violations at 375, 768, 1440px |

Coverage includes gallery and library source, excluding entrypoint/setup/declarations. Browser-only native dialog focus behavior is exercised in Playwright and is not included in the V 8 unit coverage percentage. There is no claim of full WCAG compliance or assistive-technology certification.

Production gallery assets: JavaScript 232.18kB (72.67kB gzip), CSS 8.87kB (2.67kB gzip). Library: ESM 5.31kB (1.81kB gzip), CSS 3.46kB (1.25kB gzip). These are actual Vite output sizes, not universal performance metrics.

Browser checks cover loading/disabled state, button action, validation, roving tabs, modal Tab/Shift+Tab containment, Escape dismissal, focus restoration, local submission, skip navigation, responsive overflow, production assets and absence of console/page errors. Desktop and mobile screenshots are actual production-preview captures under `docs/screenshots/`.

Failures discovered and fixed: mismatched transitive Playwright types (core pinned to matching 1.65.1); absent browser installation; native dialog boundary traversal required explicit cycling; a test needed an exact label match; consumer TypeScript needed Vite's CSS module declarations. Each affected check was rerun successfully. The consumer harness refreshes only the integrity of the freshly packed local artifact; third-party versions remain locked.

Publication, exact release SHA, matching workflow and live HTTPS verification are recorded by the release checkpoint after successful deployment. Local success alone does not establish a published release.
