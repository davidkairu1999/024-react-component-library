# Architecture

`src/lib/index.tsx` is the public typed component entry. `src/lib/tokens.css` defines CSS custom properties and component classes. `src/App.tsx` consumes these same exports; gallery examples are live components, not copies. `src/styles.css` supplies only gallery layout and decoration.

## Contracts and decisions

- **Button:** native button props plus `variant` and `loading`; loading disables repeat activation and sets `aria-busy`. Native `type` remains configurable.
- **Input / Field / InputField:** Input forwards a native ref. Field provides a label and description slots. InputField connects generated or explicit IDs to labels, help text and errors. Standalone Field consumers must wire `aria-describedby` themselves.
- **Select / Checkbox:** semantic native controls retain browser keyboard behavior. Labels are part of the reusable API.
- **Badge / Card / Alert:** content slots and typed tone choices. Error alerts use `role=alert`; other alerts use `role=status`. Avoid adding multiple simultaneous announcements in real applications.
- **Tabs:** stable caller-provided item IDs, generated group prefix, roving tab index and automatic activation. Left/right wrap; Home/End jump. Only the selected panel is visible. Callers must provide unique item IDs.
- **Dialog:** controlled `open` prop and `onClose` callback wrap `HTMLDialogElement.showModal()`. The browser supplies modal semantics and Escape handling; explicit Tab/Shift+Tab boundary cycling keeps keyboard focus inside the dialog controls. Cleanup closes the dialog and restores the triggering element's focus. Only user dismissal requests call `onClose`; programmatic close events from effect cleanup are ignored, including React StrictMode cleanup. Consumer content should call its controlled close callback rather than using a native `method="dialog"` auto-close form. Internal tabs and the Close button use `type="button"` to avoid submitting consumer forms. A visible close button is always available. The gallery has no nested dialog scenario.

## Data flow

Gallery controls own local React state → pass typed props into components → components emit native events → gallery updates state. The dialog form demonstrates local success only. No network requests or storage writes are part of application behavior.

## Distribution

Vite's gallery build writes `dist/` under the repository-specific base path. A second Vite library build writes ESM and extracted CSS to `lib/`; TypeScript emits public declarations. React modules remain external peer dependencies. Package exports expose only the public entry and stylesheet. `fixture/` installs a tarball from `npm pack`, independently typechecks and bundles the package.

## Limitations

This is an educational MVP, not a complete production design system. Theme switching, localization, nested dialogs, focus behavior in removed trigger elements and cross-browser assistive-technology testing are future work. Automated axe checks do not establish full WCAG compliance. No Accordion is included: it is reserved for independent practice.
