# Learning guide — pending personal review

## Source-reading order

1. `src/lib/tokens.css`: trace shared color, radius and spacing decisions.
2. `src/lib/index.tsx`: start with Button, then field descriptions, Tabs and Dialog.
3. `src/App.tsx`: follow one controlled prop from gallery control to component.
4. `src/lib/components.test.tsx` and `e2e/gallery.spec.ts`: compare DOM contract tests with real-browser focus behavior.
5. `vite.lib.config.ts`, `tsconfig.lib.json`, package exports and `fixture/main.tsx`: trace distribution and consumption.

## Prediction exercises

- Predict whether clicking a loading Button calls its handler. Explain the native disabled behavior.
- Predict which tab gets focus after ArrowLeft on the first tab, then Home and End.
- Predict where focus returns after closing the dialog with Escape.
- Predict which descriptions a screen reader associates with an invalid InputField.

## Debugging exercises

- Temporarily remove one field's `aria-describedby` and identify the test that detects the missing relationship.
- Change a tab's tabIndex to zero and inspect keyboard traversal before restoring the code.
- Omit the exported stylesheet in the consumer fixture and explain the difference between functionality and visual presentation.

## Interview questions

1. Why use native dialog semantics, and what still needs browser verification?
2. How do peer dependencies prevent duplicate React copies?
3. What belongs in a component API versus a design token?
4. Why does passing an axe scan not establish full accessibility compliance?
5. What does the isolated fixture prove that the gallery cannot?

## Reserved independent challenge — unimplemented

Add an accessible Accordion component with typed items, heading levels, expanded state, documentation and focused unit/browser tests. Decide between single-open and multiple-open behavior and justify it. This challenge must be completed by the learner.

Documentation reviewed: **pending**. Personal walkthrough: **pending**. Independent change: **pending**. Project status must not be marked Completed based on this implementation.
