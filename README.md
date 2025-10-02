
# React + TypeScript + GitHub Workflow Starter

This repo is a **learning scaffold** to practice React/TypeScript **together** with a professional Git/GitHub flow (branches → commits → PR → rebase/merge → squash → CI).  
It follows the video: **Curso de Typescript para React y Nextjs** (YouTube) and maps each checkpoint to a **feature branch** and **Pull Request**.

> Start by reading `PLAN.md` for the exact step‑by‑step.

## Quick start
```bash
# 1) Install Node 20 and enable Corepack (for pnpm)
corepack enable

# 2) Install deps
pnpm install

# 3) Run dev
pnpm dev
```

## Scripts
- `pnpm dev` – runs Next.js dev server
- `pnpm build` – builds the app
- `pnpm start` – starts production server
- `pnpm lint` – eslint (Next config)
- `pnpm typecheck` – TypeScript type check
- `pnpm test` – placeholder test (always passes initially)

## What you’ll practice
- Branch naming conventions
- Rebase vs merge (and resolving conflicts)
- PR hygiene (Conventional Commits, small diffs, screenshots)
- CI gates (lint, typecheck, build, test)
- Revert, cherry‑pick, bisect (advanced)

See `PLAN.md` for the daily routine and the mapping to branches/PRs.
