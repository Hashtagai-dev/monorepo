# 002: Tasks, caching and CI

**Status:** accepted

- **`turbo.json`:**
  - `build` depends on `^build`, the outputs `dist/**`, `.next/**` (excluding the cache);
  - `typecheck` and `lint` depend on `^build` only for the compiled packages;
  - `test` with the inputs `src/**`, `test/**`;
  - `dev` is `persistent` and not cached;
  - `globalDependencies`: the lockfile, the base tsconfig.
- **Affected** (`examples/affected.ts`):
  - the root changes (lockfile, `turbo.json`, the base configs, the CI files) → everything;
  - otherwise the changed packages + all their dependents.
  - Turborepo does this with `--filter=...[origin/main]`; the example is the testable spec of
    the behaviour.
- **CI** (PR):
  1. Install with the cache.
  2. The boundaries check.
  3. `turbo run lint typecheck test build --filter=...[origin/main]` with the remote cache.
  4. A preview deploy for the affected apps.
- **CI** (main): the same + deploy the affected apps.
- **Speed budget:** < 10 min p50 for a PR; the slow suites split or sharded.
