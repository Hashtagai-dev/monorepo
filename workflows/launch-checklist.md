# Launch checklist

- [ ] A clean clone builds and tests with one command (`pnpm i && pnpm turbo run build test`).
- [ ] Boundary and cycle checks pass and run in CI.
- [ ] A PR touching one app runs only its tasks (verified in CI logs); cache hits on reruns.
- [ ] Each app has its own Docker image built from a pruned workspace and deploys independently.
- [ ] No duplicate versions of React/TypeScript/zod in the lockfile.
- [ ] CODEOWNERS covers every app and package.
- [ ] Every screen has loading, empty, error and content states. Keyboard and contrast are
      checked.
- [ ] Uptime check on the production URL; the deploy can be rolled back to the previous build.
- [ ] `guides/security.md` release checklist is done.
