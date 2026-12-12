# backend/ (repo tooling)

**Read when:** changing how the repo is organized, checked or built.

```
tooling/
├── check-boundaries.ts   reads package.json files → checkBoundaries + findCycle → exit 1 on violations
├── affected.ts           (optional) explain which packages a diff affects, for humans and CI summaries
└── release.ts            wraps changesets for published packages
```

## Examples (the hard parts; type-checked and tested)

| File | Shows |
|---|---|
| `examples/affected.ts` | Affected packages from changed files: owner by longest folder match (not string prefix), dependents transitively, root files affect everything, with a reason per package; cycle detection with the cycle path |
| `examples/boundaries.ts` | Package types and scopes, the allowed layer table, scope rules with `shared`, clear violation messages |
