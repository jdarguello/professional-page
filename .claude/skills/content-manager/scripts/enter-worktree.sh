#!/usr/bin/env bash
# A writer's first command, run from inside the writer's own worktree:
#
#   bash "<manager checkout>/.claude/skills/content-manager/scripts/enter-worktree.sh" "<manager checkout>" <start>
#
# It refuses to go on unless this is a clean worktree of the same repository
# and not the manager's checkout, moves the worktree to <start>, and makes
# validation here mean what it means there:
#
#   A file can be linked from the profile and still be kept out of git on
#   purpose (a CV waiting for a web-safe version). A worktree does not have
#   it, so `npm run validate` would fail on something no writer can fix. Such
#   files are linked in from the manager's checkout. Git ignores them here as
#   it does there, so they cannot end up in a commit.
#
# Prints the worktree path, branch and commit, then the validation result.
# Exits 1 with a line starting "blocked" when the writer must stop.

set -euo pipefail
manager=${1:?usage: enter-worktree.sh <manager checkout> <start commit>}
start=${2:?usage: enter-worktree.sh <manager checkout> <start commit>}

blocked() {
  printf 'blocked   %s\n' "$1"
  exit 1
}
repository() { (cd "$1" && cd "$(git rev-parse --git-common-dir)" && pwd -P); }

[ -d "$manager" ] || blocked "the manager checkout $manager does not exist"
manager=$(cd "$manager" && pwd -P)
here=$(cd "$(git rev-parse --show-toplevel)" && pwd -P)
cd "$here"

[ "$here" != "$manager" ] || blocked "this is the manager's checkout; a writer needs a worktree of its own"
[ "$(repository "$here")" = "$(repository "$manager")" ] || blocked "this is not a worktree of the manager's repository"
[ -z "$(git status --porcelain)" ] || blocked "this worktree already has uncommitted changes"
git merge --ff-only "$start" >/dev/null 2>&1 || blocked "cannot fast-forward this worktree to $start"

git -C "$manager" ls-files --others --ignored --exclude-standard -- public | while IFS= read -r file; do
  [ -e "$here/$file" ] && continue
  if git check-ignore -q -- "$file"; then
    mkdir -p "$(dirname "$here/$file")"
    ln -s "$manager/$file" "$here/$file"
    printf 'linked    %s (kept out of git on purpose; leave it alone)\n' "$file"
  else
    printf 'note      %s exists only in the manager checkout and is not ignored at this commit; not linked\n' "$file"
  fi
done

printf 'worktree  %s\n' "$here"
printf 'branch    %s\n' "$(git branch --show-current)"
printf 'commit    %s\n' "$(git rev-parse HEAD)"
npm run --silent validate
