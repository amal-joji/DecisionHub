# Contributing to DecisionHub

Thank you for contributing to DecisionHub!

## Project Structure

- `app/` — Next.js App Router pages and layouts
- `components/` — Reusable UI components (`Badge`, `Button`, `Card`, `Modal`, `Toast`, `AppShell`)
- `lib/algorithms/` — Core MCDA Weighted Sum Model (`wsm.ts`) and sensitivity analysis (`sensitivity.ts`)
- `lib/` — State store, CSV/report export utilities, and sample data
- `tests/` — Standalone Node.js unit tests (`*.test.mjs`)

## Development Workflow

```bash
npm install
npm run dev
```

## Verification

Before submitting changes, run the type checker, linter, and unit tests:

```bash
npm run type-check
npm run lint
npm test
```
