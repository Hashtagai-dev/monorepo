---
name: add-package
description: Add an app or a package to the monorepo - choose its type and scope, create package.json with exports and metadata, extend shared tsconfig/eslint, wire turbo tasks with inputs/outputs, add README with owner, update CODEOWNERS, and verify boundaries and affected CI.
---

# Add an app or a package

1. **Decide** the type (`app`, `feature`, `ui`, `data`, `util`, `config`) and the scope
   (`web`, `admin`, `mobile`, `api`, `shared`). If two apps need it, it's `shared` or it lives
   in the scope they both are.
2. **Create** `apps/<name>` or `packages/<name>` with:
   - `package.json`: `@<org>/<name>`, `private`, `exports`, the type/scope metadata, the
     scripts, the deps via `workspace:*` and `catalog:`;
   - `tsconfig.json` extending `@<org>/config/tsconfig/<preset>`;
   - `eslint.config.js` from the shared config;
   - `src/index.ts` (the public API only);
   - `README.md` (purpose, public API, owner).
3. **turbo.json:** the tasks inherit; add `outputs` if it builds; the env vars it reads.
4. **CODEOWNERS:** add the folder.
5. **Verify:** `pnpm tooling:check-boundaries`, `pnpm turbo run lint typecheck test --filter=<name>...`,
   and a dry run of the affected (`--dry=json`) to see who depends on it.
