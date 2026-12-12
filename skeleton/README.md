# skeleton/

The folder tree of the **project you will create**, with the README of each folder at the same
path (`skeleton/packages/ui/README.md` → `packages/ui/README.md`). `PROJECT_README.md` becomes the
root `README.md`. Skill: `folder-readmes`.

The default stack is shown. For other stacks, keep the same folders and rules
(`start/stack.md` maps them).

```
<repo>/
├── README.md                    ← PROJECT_README.md
├── apps/
│   ├── web/                     Next.js or Angular
│   ├── api/                     NestJS or Hono
│   ├── mobile/                  Expo (optional)
│   └── docs/                    (optional)
├── packages/
│   ├── ui/                      design system (React or Angular components), tokens
│   ├── api-client/              typed client + zod schemas shared by apps and api
│   ├── db/                      schema, migrations, generated types (used by api only)
│   ├── utils/                   pure functions
│   ├── features/<name>/         (optional) feature code shared by several apps
│   └── config/
│       ├── tsconfig/            base, react, node, angular presets
│       ├── eslint/              shared config incl. boundary rules
│       └── tailwind/            preset with tokens
├── tooling/                     scripts (check-boundaries, affected, release)
├── pnpm-workspace.yaml          workspaces + catalog of shared dependency versions
├── turbo.json                   task pipeline, inputs/outputs, env
├── .changeset/
├── .github/workflows/
└── specs/
```
