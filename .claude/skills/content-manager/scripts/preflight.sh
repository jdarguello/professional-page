#!/usr/bin/env bash
# Checks that this checkout can host a content-team run, and prints the values
# the run needs: run id, base commit, checkout path, branch, pages.
#
# Writers work in git worktrees, and a worktree holds only what is committed.
# Anything uncommitted here is invisible to them: they would write on top of
# stale content and validate against stale rules. So this stops when it finds
# any, and says what.
#
# Usage: bash .claude/skills/content-manager/scripts/preflight.sh
# Exits 1 when the run should not start. Changes nothing.

set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

problems=0
problem() {
  printf 'problem   %s\n' "$1"
  problems=$((problems + 1))
}
indent() { sed 's/^/          /'; }

# 1. Tracked files with uncommitted changes.
changed=$(git status --porcelain --untracked-files=no)
if [ -n "$changed" ]; then
  problem "uncommitted changes; writers would start from the last commit, without them:"
  printf '%s\n' "$changed" | indent
fi

# 2. Untracked files. Inside the folders a writer reads or validates against
#    they break the run; anywhere else they are only worth knowing about.
untracked=$(git status --porcelain --untracked-files=all | sed -n 's/^?? //p')
needed=$(printf '%s\n' "$untracked" | grep -E '^(content|public|src|scripts|\.claude)/' || true)
other=$(printf '%s\n' "$untracked" | grep -vE '^(content|public|src|scripts|\.claude)/' || true)
if [ -n "$needed" ]; then
  problem "files that are not committed, in folders the writers depend on:"
  printf '%s\n' "$needed" | indent
fi
if [ -n "$other" ]; then
  printf 'note      untracked files; writers cannot see them unless a task names them by absolute path:\n'
  printf '%s\n' "$other" | indent
fi

# 3. The team itself has to be in the commit the worktrees are cut from.
for path in \
  .claude/agents/section-writer.md \
  .claude/agents/section-reviewer.md \
  .claude/workflows/content-review.js \
  .claude/skills/content-manager/rubric.md \
  .claude/skills/content-manager/scripts/enter-worktree.sh; do
  git cat-file -e "HEAD:$path" 2>/dev/null || problem "$path is not in the last commit"
done

# 4. Start from content that is valid, so every later error belongs to a draft.
if ! validation=$(npm run --silent validate 2>&1); then
  problem "content/profile.js does not validate; fix it before adding to it:"
  printf '%s\n' "$validation" | indent
fi

if [ "$problems" -gt 0 ]; then
  printf '\n%s problem(s). Nothing was started.\n' "$problems"
  exit 1
fi

default=$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##' || true)
printf 'run       %s\n' "$(date +%Y%m%d-%H%M%S)"
printf 'base      %s\n' "$(git rev-parse HEAD)"
printf 'checkout  %s\n' "$(pwd -P)"
printf 'branch    %s\n' "$(git branch --show-current)"
printf 'default   %s\n' "${default:-unknown}"
printf 'pages     %s\n' "$(npm run --silent screens | tr '\n' ' ' | sed 's/ $//')"
