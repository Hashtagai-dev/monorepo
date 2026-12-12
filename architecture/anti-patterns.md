# Anti-patterns

| Don't | Why it breaks | Do instead |
|---|---|---|
| Deep imports (`@acme/ui/src/button/internal`) | Couples to internals | `exports` map with public entry points |
| Apps importing apps | Hidden coupling, can't deploy separately | Extract a package |
| Cycles between packages | Builds and caches break | `findCycle` in CI; split the shared part |
| `turbo.json` without `inputs`/`outputs` | Wrong cache hits or no caching | Declare them; env vars in `env` |
| Running every task on every PR | Slow CI, people skip it | Affected only (`affected.ts`) + remote cache |
| `"*"` versions for internal deps without `workspace:` | Installs from npm by accident | `workspace:*` |
| Each app with its own copy of eslint/tsconfig | Drift | `packages/config` presets |
| One `utils` with everything | Junk drawer | Purpose-named packages |
| Dockerfiles copying the whole repo | Huge images, slow builds | `turbo prune --docker` per app |
