# Stack: what can be used, and when

## Default: pnpm workspaces + Turborepo + Changesets

| Part | Choice | Notes |
|---|---|---|
| Package manager | **pnpm** (workspaces, `catalog:` for shared versions, strict node_modules) | `corepack` pins the version |
| Task runner | **Turborepo** (`turbo.json` pipeline, caching, `--filter`, `turbo prune`) | Remote cache: Vercel or self-hosted (`ducktors/turborepo-remote-cache`) |
| TypeScript | Project references or "internal packages" consumed as source (`exports` → `src/index.ts`) | Simple and fast for apps |
| Lint | ESLint flat config in `packages/config/eslint` + boundaries (`eslint-plugin-boundaries`) + `tooling/check-boundaries` | |
| Versioning | **Changesets** for the published packages | |
| CI | GitHub Actions with the affected filter and the remote cache | |

## Track B: Nx

Nx for the larger orgs: the project graph, `nx affected`, the module boundary rules with tags
(`type:*`, `scope:*`), the generators, the distributed task execution. The same folder layout
and the same rules (`examples/boundaries.ts` mirrors Nx tags).

## Not recommended

| Option | Why |
|---|---|
| Relative imports across packages (`../../packages/ui/src`) | Bypasses the package APIs and the boundaries |
| A package per tiny helper | Overhead; group by purpose |
| A giant `shared` package | Everything depends on everything |
| Different versions of React/TypeScript per app | Subtle bugs, duplicate bundles |
