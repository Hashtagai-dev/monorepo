# Security model

The baseline is in `guides/security.md`.

- **Secrets:**
  - per app, from the environment (never in the shared packages);
  - Turborepo `env`/`globalEnv` declares which variables affect the tasks (and are hashed);
  - the remote cache must not contain the secrets — never write them into the build outputs.
- **Server-only code:**
  - `packages/db` and any package with credentials are `scope:api` (or server-only) and can't
    be imported by the frontend apps (the boundaries);
  - add `server-only` / a lint rule as well.
- **Remote cache:** authenticated (a token per CI and per developer); signed artifacts
  (`TURBO_REMOTE_CACHE_SIGNATURE_KEY`) so a poisoned cache can't inject code.
- **Dependencies:**
  - one lockfile;
  - Renovate grouped updates;
  - `pnpm audit`;
  - `onlyBuiltDependencies` allowlist for the install scripts (pnpm).
- **CODEOWNERS:** the security-sensitive packages (auth, db, payments) require their owners'
  review.
- **Publishing:** npm provenance + 2FA/OIDC trusted publishing for the public packages.
