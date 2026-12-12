# 003: Versioning and releases

**Status:** accepted

- **Apps** aren't versioned by number; they deploy from main (the commit SHA is the version,
  in the image tags and Sentry releases).
- **Internal packages** (private) aren't versioned (`workspace:*`).
- **Published packages** use **Changesets**:
  1. Every PR touching them adds a changeset (the bump type + the note).
  2. The release workflow opens the "Version Packages" PR.
  3. Merging publishes to npm with provenance and creates the tags and the changelogs.
- **Breaking changes in the internal packages:** fix all the consumers in the same PR (the
  monorepo's main advantage); a codemod for the large changes.
