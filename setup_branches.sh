
#!/usr/bin/env bash
set -euo pipefail

echo "Ensure you have committed the initial state and set origin before running."
branches=(
  "feature/setup"
  "feature/structure-pages"
  "feature/components"
  "feature/state"
  "feature/hooks"
  "feature/data-fetching"
  "feature/ui-styling"
  "feature/error-handling"
  "chore/ci"
)

for b in "${branches[@]}"; do
  git switch -c "$b"
  git commit --allow-empty -m "chore: start branch $b"
  git push -u origin "$b"
  git switch -
done

echo "All branches pushed. Open PRs from GitHub UI as you progress."
