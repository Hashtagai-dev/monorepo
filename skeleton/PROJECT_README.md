# <Product name>

<One sentence: which products live in this repo and who owns them.>

## Run locally

```bash
corepack enable && pnpm install
pnpm dev --filter web          # or: pnpm turbo run dev
pnpm turbo run lint typecheck test build
```

## Map

| Folder | What it is |
|---|---|
| `apps/` | Deployable applications |
| `packages/ui` | Design system |
| `packages/api-client` | Typed API client and schemas |
| `packages/db` | Database schema (api only) |
| `packages/utils` | Pure helpers |
| `packages/config` | Shared tsconfig, eslint, tailwind |
| `tooling/` | Repo scripts |
| `specs/` | What we build and why |

Each folder has its own README. Read it before changing that folder.

## Rules

- Typed, scoped packages with layer rules.
- Apps never import apps.
- One version per dependency (catalog).
- Tasks declare inputs/outputs.
- CI runs affected only.
- A README per package.
- Pages compose components. Every screen has loading, empty, error and content states.
