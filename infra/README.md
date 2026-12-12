# infra/

General rules are in `guides/deploy.md`.

- **Docker per app:**
  1. `turbo prune <app> --docker` → `out/json` (the package.json files + the lockfile) and
     `out/full`.
  2. Install with only `out/json` (the cached layer).
  3. Copy `out/full`, `turbo run build --filter=<app>`.
  4. A slim runtime stage.
- **Deploys:** one workflow per app, triggered when the app is in the affected set; the
  frontend apps on Vercel/static hosting, the api in a container platform.
- **Remote cache:** Vercel Remote Cache or self-hosted; the tokens in the CI secrets; the
  signature key on.
- **Renovate:** grouped (framework, tooling, types); the catalog updated in one PR.
- **Dev experience:** `pnpm dev` runs the apps with `turbo` (`persistent` tasks), the
  `.vscode` recommended extensions, the workspace TypeScript version.
