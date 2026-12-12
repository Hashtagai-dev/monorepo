---
name: extract-shared-code
description: Move code duplicated or imported across apps into a proper package in the monorepo - find the duplication, choose the package type/scope, define a small public API, move code and tests, update imports with a codemod, and check boundaries, cycles and bundle size.
---

# Extract shared code

1. **Find it:** the duplicated components/functions, or the cross-app imports flagged by the
   boundaries check.
2. **Choose the home:** an existing package by purpose (`ui`, `utils`, `api-client`) or a new
   one (the skill `add-package`). Don't create a junk-drawer package.
3. **Public API:** export only what the consumers need; keep the internals unexported.
4. **Move** the code with its tests; replace the copies with the imports (a codemod or the
   IDE refactor across the workspace).
5. **Check:** boundaries + cycles; the typecheck and the tests of all the consumers (the
   affected set); the bundle size of the frontend apps unchanged or smaller.
6. **Document:** the README of the package; note it in the PR.
