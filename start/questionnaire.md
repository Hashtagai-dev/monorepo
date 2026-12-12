# Questionnaire: ask before building

**How to use it:**
- Ask in **one message**, in the person's language. The questions are written for people who
  have never programmed.
- Skip what the request already answers.
- ★ marks the default.
- Record the answers in `specs/000-foundation/spec.md`.

---

**1. Which apps will live in this repository?** (several: website, web app, admin panel,
API/backend, mobile app, desktop app, documentation)

**2. Which frontend technology?**
- a) ★ Next.js (React)
- b) Angular
- c) Both (different apps)

**3. Will any package be published for others to install (npm)?**
- a) Yes — which?
- b) ★ No, everything is internal

**4. How many people/teams work in it?**
- a) ★ One small team
- b) Several teams (we need owners per folder)

→ b: CODEOWNERS, Nx with stricter boundaries, maybe.

**5. Where do the apps run?** (Vercel, own servers with Docker, app stores…)

**6. Does a monorepo already exist?**
- a) ★ No, start fresh
- b) Yes — we want to reorganize it (migration plan)
