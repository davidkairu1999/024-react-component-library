# Verification — 2026-12-02

Local environment: existing Node 24.22.3, npm 10.9.2, macOS ARM64. Chromium 1255 installed in an ignored Project 100 workspace cache. GitHub Actions repeats the clean installation and production-browser checks on Linux.

| Check | Actual result |
| --- | --- |
| `npm ci` | Passed, 207 installed packages |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed, strict TypeScript |
| `npm test` | 12 tests passed in 3 files |
| V8 coverage | Statements 73.73% (73/99), branches 78.31% (65/83), functions 73.68% (28/38), lines 73.40% (69/94) |
| `npm run build` | Passed, gallery plus ESM/CSS/declarations library |
| `npm run test:e2e` | 5 Chromium tests passed |
| `npm run test:consumer` | Packed library installed via clean fixture lockfile; fixture TypeScript and Vite production build passed |
| `npm audit` | 0 vulnerabilities |
| axe scans | 0 violations at 375, 768, 1440px |

Coverage includes gallery and library source, excluding entrypoint/setup/declarations. Browser-only native dialog focus behavior is exercised in Playwright and is not included in the V8 unit coverage percentage. There is no claim of full WCAG compliance or assistive-technology certification.

Production gallery assets: JavaScript 232.23kB (72.68kB gzip), CSS 8.87kB (2.67kB gzip). Library: ESM 5.38kB (1.82kB gzip), CSS 3.46kB (1.25kB gzip). These are actual Vite output sizes, not universal performance metrics.

Browser checks cover loading/disabled state, button action, validation, roving tabs, modal Tab/Shift+Tab containment, Escape dismissal, focus restoration, local submission, skip navigation, responsive overflow, production assets and absence of console/page errors. Desktop and mobile screenshots are actual production-preview captures under `docs/screenshots/`.

Failures discovered and fixed: mismatched transitive Playwright types (core pinned to matching 1.65.1); absent browser installation; native dialog boundary traversal required explicit cycling; a test needed an exact label match; consumer TypeScript needed Vite's CSS module declarations. Each affected check was rerun successfully. The consumer harness refreshes only the integrity of the freshly packed local artifact; third-party versions remain locked.

Publication, exact release SHA, matching workflow and live HTTPS verification are recorded by the release checkpoint after successful deployment. Local success alone does not establish a published release.

Independent review additionally found implicit form submission from internal tab buttons and duplicate dialog close callbacks during effect cleanup. Explicit button types and one controlled user-dismiss path fix these cases. Three focused regression tests now cover containing forms, initially-open StrictMode dialogs, and exactly-once dismiss callbacks; the full browser suite and isolated consumer passed again.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
