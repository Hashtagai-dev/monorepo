# Workflow: new project from this Blueprint

1. **Questionnaire** (`start/questionnaire.md`). Record the answers in
   `specs/000-foundation/spec.md`.
2. **Foundation:**
   - Pick the stack (`start/stack.md`).
   - Scaffold with the official generators.
   - Copy the skeleton READMEs (skill `folder-readmes`).
   - Set up lint, format, tests and CI.
3. **Content and fixtures:** realistic sample content for every screen.
4. **Slices, in order.** Each one is a spec, then tasks, then verification (`start/spec-driven.md`):
   1. Repo: pnpm workspaces, turbo.json, config packages (tsconfig, eslint), CI with lint/typecheck/test.
   2. First app (web) + ui package + utils; boundaries check in CI.
   3. API app + api-client package with shared schemas; db package.
   4. Remote cache (Vercel or self-hosted) + affected-only CI.
   5. Docker per app with turbo prune; per-app deploy workflows.
   6. Changesets for published packages (if any); release workflow.
   7. Mobile/docs apps if needed; ownership (CODEOWNERS).
5. **Verify each slice:**
   - lint, test, build;
   - open every screen in its four states;
   - check it on a phone, in dark mode and with the keyboard only.
6. Then `launch-checklist.md`.
