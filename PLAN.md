
# Plan: React + TS + GitHub (Branches/PRs)

This plan maps tutorial milestones to **Git branches** and **Pull Requests**.
Use it as a checklist while following the video.

---

## 0) Repository bootstrap
```bash
git init
git add .
git commit -m "chore: initial commit (setup tutorial scaffold)"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## 1) Setup Next.js + TypeScript
**Branch:** `feature/setup`  
**What:** Confirm Next + TS runs; adjust `tsconfig`, base pages.
```bash
git switch -c feature/setup
# Make small adjustments (if any), run dev, ensure OK
git commit -am "chore(setup): confirm TS/Next baseline"
git push -u origin feature/setup
# Open PR → squash & merge
```

## 2) Basic pages structure
**Branch:** `feature/structure-pages`  
**What:** Add a couple of pages/routes.
```bash
git switch main && git pull --ff-only
git switch -c feature/structure-pages
# Add a new route
git add .
git commit -m "feat(pages): add basic routes"
git push -u origin feature/structure-pages
# If main advanced:
git fetch origin && git rebase origin/main && git push --force-with-lease
# PR → squash & merge
```

## 3) Typed component
**Branch:** `feature/components`
```bash
git switch main && git pull --ff-only
git switch -c feature/components
# Add a typed component
git add src/components/Greeting.tsx
git commit -m "feat(ui): add Greeting component with typed props"
git push -u origin feature/components
# PR → squash & merge
```

## 4) State with useState<number>
**Branch:** `feature/state`
```bash
git switch main && git pull --ff-only
git switch -c feature/state
git add src/components/Counter.tsx
git commit -m "feat(state): add Counter with typed state"
git push -u origin feature/state
# PR → squash & merge
```

## 5) Custom hook
**Branch:** `feature/hooks`
```bash
git switch main && git pull --ff-only
git switch -c feature/hooks
git add src/hooks/useLocalStorage.ts
git commit -m "feat(hooks): add useLocalStorage hook"
git push -u origin feature/hooks
# PR → squash & merge
```

## 6) Data fetching
**Branch:** `feature/data-fetching`
```bash
git switch main && git pull --ff-only
git switch -c feature/data-fetching
git add src/app/data/page.tsx
git commit -m "feat(api): add typed data fetching example"
git push -u origin feature/data-fetching
# PR → squash & merge
```

## 7) Styling & UI
**Branch:** `feature/ui-styling`
```bash
git switch main && git pull --ff-only
git switch -c feature/ui-styling
# Add basic styles, components polish
git commit -am "feat(ui): polish UI styling"
git push -u origin feature/ui-styling
# PR → squash & merge
```

## 8) Error handling & validation
**Branch:** `feature/error-handling`
```bash
git switch main && git pull --ff-only
git switch -c feature/error-handling
git add src/lib/validation.ts
git commit -m "feat(validation): add basic input validation"
git push -u origin feature/error-handling
# PR → squash & merge
```

## 9) CI pipeline
**Branch:** `chore/ci`
```bash
git switch main && git pull --ff-only
git switch -c chore/ci
git add .github/workflows/ci.yml
git commit -m "chore(ci): add GitHub Actions (lint/typecheck/build/test)"
git push -u origin chore/ci
# PR → squash & merge
```

## Daily routine (repeat)
```bash
git fetch origin
git switch main && git pull --ff-only
git switch -c feature/<HU-XXX-topic>   # or switch existing branch
# work → add → commit (Conventional Commits)
pnpm lint && pnpm typecheck && pnpm test && pnpm build
git fetch origin && git rebase origin/main
git push --force-with-lease
# Open/update PR → request review → squash & merge
```

## Revert & recovery
- Revert a public commit:
```bash
git revert <sha>
git push
```
- Revert a public merge:
```bash
git revert -m 1 <merge_sha>
git push
```
- Local “oops” (no push yet):
```bash
git switch -c backup/just-in-case
git reset --hard HEAD~1
```

Keep PRs **small**, use **screenshots/GIFs**, and ensure CI is green.
