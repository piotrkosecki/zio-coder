# Repository Guidelines

## Project Structure & Module Organization
`packages/cli` hosts the executable TypeScript CLI, while `packages/core`, `packages/test-utils`, and `packages/vscode-ide-companion` provide shared logic, fixtures, and the VS Code bridge. Long-form docs and design notes live in `docs/`, automation scripts stay in `scripts/`, and `integration-tests/` contains Vitest scenarios that spin up the CLI plus sandbox drivers. Build outputs land in `dist/` (ignored by git).

## Build, Test, and Development Commands
- `npm install`: installs root deps plus every workspace.
- `npm run build`: compiles TypeScript, bundles assets, and prepares `dist/cli.js`.
- `npm run build:all`: additionally builds the sandbox image and VS Code companion.
- `npm start`: launches the local CLI with the current workspace sources.
- `npm run bundle`: regenerates commit metadata and packs the distributable.
- `npm run lint`, `npm run lint:fix`, `npm run format`: apply ESLint + Prettier across workspaces.
- `npm run clean`: removes `dist/` and cache directories defined in `scripts/clean.js`.

## Coding Style & Naming Conventions
Code is TypeScript (ESM) targeting Node 20+. Prettier enforces 2-space indentation and double-quoted JSON; run it before pushing. ESLint is configured via `eslint.config.js` plus custom checks in `eslint-rules/`; lint errors are treated as blocking. Favor `camelCase` for functions, `PascalCase` for types/classes, and `kebab-case` for CLI flags and script names.

## Testing Guidelines
Vitest drives unit tests (`npm run test`) concurrently across workspaces; name files `*.test.ts` or `*.spec.ts`. For CLI-story tests, use `npm run test:scripts` (targets `scripts/tests`). End-to-end coverage lives in `integration-tests/`; run `npm run test:e2e` for the sandbox-less path or `npm run test:integration:all` to cover Docker/Podman providers. `npm run test:ci` adds coverage via `@vitest/coverage-v8`—keep new code at or above existing coverage thresholds.

## Commit & Pull Request Guidelines
Follow Conventional Commits (e.g., `feat(cli): add scala-template flag`) and keep commits focused. Reference an open issue in every PR and describe both the intent and how you validated it. Always run `npm run preflight` locally; the command executes clean, format, lint, build, typecheck, and the CI test suite. Update `docs/` whenever behavior or flags change and include screenshots or terminal captures when the UX shifts.

## Security & Configuration Tips
Never commit keys—set `ZIO_CODER_API_KEY`, `ZIO_CODER_BASE_URL`, `ZIO_CODER_MODEL`, and sandbox toggles (`ZIO_CODER_SANDBOX`, `ZIO_CODER_SYSTEM_MD`) via your shell or `.env.local`. When exercising fine-tuned models, isolate credentials per provider and verify the sandbox setting before running integration tests.
