# Blueprint: monorepo

A clean structure for several apps sharing code in one repository:
- **pnpm workspaces** + **Turborepo** task pipeline (`build`, `lint`, `test`, `typecheck`
  with the dependencies and the cache); **Nx** as the alternative for the larger orgs;
- **apps/**: web (Next.js or Angular), api (NestJS/Hono), mobile (Expo), docs…
- **packages/**: `ui` (the design system), `data`/`api-client` (typed client, schemas),
  `utils`, `config` (tsconfig, eslint, tailwind presets), `features/*` when shared across the
  apps;
- **boundaries:** each package has a **type** and a **scope**; the dependency rules keep the
  graph layered (`examples/boundaries.ts`), checked in CI;
- **fast CI:** only **affected** packages run (`examples/affected.ts`), the remote cache shares
  the results between CI and the laptops;
- **internal packages** as TypeScript source (no build step) or compiled when published;
  **Changesets** for the versions and the changelogs of the published packages;
- **Docker** per app with `turbo prune` for the small images; the per-app deploys.

> **You are the agent.** Read `start/how-to-work.md` once. It says how to read this Blueprint
> without wasting tokens, what you may decide alone and how to verify.

## Start here

| The request is… | Read, in this order |
|---|---|
| **A new monorepo** | `start/questionnaire.md` (ask) → `start/spec-driven.md` → `start/stack.md` → `architecture/` → `skeleton/README.md` |
| Package types and boundaries | `architecture/decisions/001-packages-and-boundaries.md` → `backend/examples/boundaries.ts` |
| Fast CI, affected and caching | `architecture/decisions/002-tasks-and-ci.md` → `backend/examples/affected.ts` |
| Versioning and publishing | `architecture/decisions/003-versioning.md` |
| Adding an app or a package | `skills/add-package/` |

Always read `architecture/overview.md` and `architecture/anti-patterns.md` first.

## Map

```
monorepo/
├── start/          how to work · questionnaire · stack choices · spec-driven process
├── architecture/   overview · anti-patterns · security · references · decisions/
├── backend/        repo tooling: boundaries, affected · examples of the hard parts
├── infra/          CI, caching, Docker per app, releases
├── skeleton/       the folder tree of the repo you will create, with a README per folder
├── guides/         shared engineering guides
├── skills/         tasks the agent can run (installed into .claude/skills)
└── workflows/      new project · launch checklist
```

## Non-negotiable rules

1. **Every package has a type and a scope,** and dependencies follow the layer rules (apps → features → ui/data → utils); CI fails on violations and cycles.
2. **Apps never import from other apps;** shared code moves to a package with a clear name and owner.
3. **One version of each external dependency across the repo** (pnpm catalog), upgraded together.
4. **Tasks declare their inputs and outputs** so caching is correct; nothing reads files outside its package except declared globals.
5. **CI runs only what a change affects** and must stay under 10 minutes for a typical PR.
6. **Each package has a README** with its purpose, its public API and its owner.
7. **Every screen has loading, empty, error and content states** (`guides/ui-states.md`).
8. **Componentize every screen and write human-readable code** (`guides/components.md`):
   - a page composes;
   - repeated items and named UI concepts are components;
   - full names, small functions, no clever one-liners.
9. **If no stack is requested**, use the defaults in `start/stack.md`.
