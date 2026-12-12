# 001: Packages and boundaries

**Status:** accepted

- **Naming:** `@<org>/<name>` (`@acme/ui`, `@acme/api-client`); the folders match the names.
- **Each `package.json`:**
  - `"private": true` unless published;
  - `exports` with the public entry points;
  - a `"hashtag"` / `nx.tags`-style metadata: `{ "type": "ui", "scope": "shared" }`;
  - the scripts `build` (if compiled), `lint`, `typecheck`, `test`.
- **Internal packages** are consumed as TypeScript source (the app bundler compiles them) — no
  build step, instant changes. The packages that need a build (published libraries,
  Node-only packages used by Docker images) have a `build` and `dist` outputs.
- **Boundary check** (`examples/boundaries.ts`) in `tooling/check-boundaries` reads every
  `package.json`, validates the type/scope rules and the cycles (`findCycle` in
  `examples/affected.ts`); it runs in CI and in the pre-push hook. ESLint
  `eslint-plugin-boundaries` mirrors it at the import level.
- **Ownership:** CODEOWNERS per app/package; each package README states the owner.
