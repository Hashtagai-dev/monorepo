# packages/

| Package | Type | Scope | Purpose |
|---|---|---|---|
| `ui` | ui | shared | Design system components and tokens |
| `api-client` | data | shared | Typed API client and zod schemas |
| `db` | data | api | Schema, migrations, generated types |
| `utils` | util | shared | Pure helpers |
| `config/*` | config | shared | tsconfig, eslint, tailwind presets |

Every package declares its type and scope in `package.json`; `tooling/check-boundaries`
enforces the rules. How to add one: the skill `add-package`.
