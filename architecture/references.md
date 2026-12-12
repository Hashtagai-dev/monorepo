# References

What was studied to write this Blueprint, and what was taken. No code was copied.

| Source | Taken |
|---|---|
| [vercel/turborepo examples](https://github.com/vercel/turborepo/tree/main/examples) | `apps/` + `packages/` layout, internal packages, shared configs, `turbo prune` Docker builds, remote caching |
| [nrwl/nx](https://github.com/nrwl/nx) | Project graph, affected commands, module boundaries with type/scope tags |
| [changesets/changesets](https://github.com/changesets/changesets) | Versioning and changelogs for published packages, release PRs |
| pnpm docs | Workspaces, `workspace:` protocol, catalogs, strictness |
| cal.com and shadcn/ui repositories | Real-world app/package splits, shared UI and config packages |
