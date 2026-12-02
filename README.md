# Element — React Component Library

Project 024 is a small, typed React component library and an interactive documentation gallery. All gallery content is fictional. It demonstrates reusable UI contracts and keyboard behavior; it does not claim comprehensive WCAG conformance.

## Run locally

Use Node **24.22.3** (see `.nvmrc`) and npm. Every dependency is pinned in `package-lock.json`.

```sh
npm ci
npm run dev
```

The development and deployment base path is `/024-react-component-library/`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
npm run test:consumer
```

`npm run build` creates both the production gallery in `dist/` and the library in `lib/`. Playwright starts a production preview automatically, on port 4224. Tests exercise Chromium at 375, 768 and 1440 pixels. Set `PLAYWRIGHT_BASE_URL` to the deployed project URL to run the same checks remotely.

## Consume the library

```sh
npm run build:lib
npm pack --ignore-scripts
# In a separate React 19 application:
npm install /absolute/path/element-react-kit-1.0.0.tgz
```

```tsx
import { Button, InputField, Card } from 'element-react-kit'
import 'element-react-kit/styles.css'

<Card title="Example">
  <InputField label="Workspace name" hint="Use a fictional name." />
  <Button onClick={() => console.log('local action')}>Save</Button>
</Card>
```

Exports: `Button`, `Input`, `Field`, `InputField`, `Select`, `Checkbox`, `Badge`, `Card`, `Alert`, `Tabs`, `Dialog` and their public interfaces. React and React DOM are peers, not bundled into the library. No npm publication is authorized or performed. The package remains private.

The independent consumer under `fixture/` installs the locally packed tarball, checks public TypeScript declarations and builds a real Vite application. Its own lockfile supports clean installation. Run `npm run test:consumer` after the root build.

## Documentation

- [Architecture and component contracts](docs/architecture.md)
- [Learning guide and reserved challenge](docs/learning-guide.md)
- [Verification evidence](docs/verification.md)
- [Demo walkthrough and screenshots](docs/demo.md)
- [Project report](docs/project-report.md)

![Element gallery](docs/screenshots/gallery-1440.png)

## Boundaries

The gallery has no backend, persistence, external assets, telemetry or real submission. Tabs use automatic activation for local content; do not use that pattern for slow network panels. Native dialogs require modern browser support. The consumer fixture proves local package consumption, not npm publication. The independent Accordion challenge is intentionally unimplemented. Personal learning remains pending.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](docs/release.md). Application status is **Implemented**; personal learning remains pending.
