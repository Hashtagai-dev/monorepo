# Overview

```
 apps/web ─┬─► packages/features/* ─┬─► packages/ui ─────► packages/utils
 apps/admin┘                        └─► packages/api-client ─► packages/utils
 apps/api ───► packages/db, packages/api-client (schemas), packages/utils
 all ───────► packages/config (tsconfig, eslint, tailwind)        [dev dependencies]

 turbo run <task> --filter=...[origin/main]  →  affected packages only, cached by inputs hash
```

## Package types and scopes

| Type | Contains | May depend on |
|---|---|---|
| `app` | A deployable application | feature, ui, data, util, config |
| `feature` | Screens/logic for one domain shared by several apps | ui, data, util |
| `ui` | Design-system components, tokens | ui, util |
| `data` | API client, schemas, db | data, util |
| `util` | Pure functions | util |
| `config` | tsconfig/eslint/tailwind presets | — |

**Scopes:** `web`, `admin`, `mobile`, `api`, `shared`. A package may use its own scope or
`shared`.
