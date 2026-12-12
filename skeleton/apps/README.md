# apps/

Deployable applications only (`web`, `admin`, `api`, `mobile`, `docs`). Each has its own
README, Dockerfile (if containerized) and deploy workflow.

**Rules:** apps never import other apps; shared code goes to `packages/`. Each app follows its
own Blueprint (`nextjs`, `angular`, `api-starter`, `mobile-app`) for its internal structure.
