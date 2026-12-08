#!/usr/bin/env bash
# Clears away what a finished content-team run left behind:
#   - the writers' worktrees under .claude/worktrees/ (one per page: a writer
#     keeps its worktree through every round)
#   - the worktrees' own branches
#   - the run's draft branches that are merged into the current branch
#
# It never discards work: a worktree with uncommitted files is kept, and a
# draft branch that is not merged is kept and listed. Run it only after the
# run has returned; a worktree still in use by a writer is locked and skipped.
#
# Usage: bash .claude/skills/content-manager/scripts/cleanup.sh <run>

set -euo pipefail
run=${1:?usage: cleanup.sh <run>   (the run id preflight.sh printed)}
cd "$(git rev-parse --show-toplevel)"
here=$(pwd -P)

drafts=$(git for-each-ref --format='%(refname:short)' "refs/heads/draft/$run/")
tips=$(git for-each-ref --format='%(objectname)' "refs/heads/draft/$run/")
if [ -z "$drafts" ]; then
  echo "no draft branches for run $run"
  exit 0
fi

# A worktree belongs to this run when it sits on one of the run's draft
# commits: a writer's worktree stays on the last draft it handed over.
path=""; head=""; branch=""; locked=""
finish_entry() {
  [ -n "$path" ] || return 0
  [ "$path" != "$here" ] || return 0
  case "$path" in */.claude/worktrees/*) ;; *) return 0 ;; esac
  printf '%s\n' "$tips" | grep -qxF "$head" || return 0

  if [ -n "$locked" ]; then
    echo "kept      $path (locked: a writer may still be using it)"
  elif [ -n "$(git -C "$path" status --porcelain)" ]; then
    echo "kept      $path (uncommitted files)"
  else
    git worktree remove "$path"
    echo "removed   $path"
    case "$branch" in
      worktree-*) git branch -D "$branch" >/dev/null && echo "removed   branch $branch (same commit as its draft branch)" ;;
    esac
  fi
}
while IFS= read -r line; do
  case "$line" in
    "worktree "*) finish_entry; path=${line#worktree }; head=""; branch=""; locked="" ;;
    "HEAD "*) head=${line#HEAD } ;;
    "branch refs/heads/"*) branch=${line#branch refs/heads/} ;;
    locked*) locked=yes ;;
  esac
done < <(git worktree list --porcelain)
finish_entry
git worktree prune

# Draft branches: delete the merged ones, keep and name the rest.
kept=0
for draft in $drafts; do
  if git merge-base --is-ancestor "$draft" HEAD; then
    git branch -D "$draft" >/dev/null
    echo "removed   branch $draft (merged)"
  else
    echo "kept      branch $draft (not merged into $(git branch --show-current))"
    kept=$((kept + 1))
  fi
done

if [ "$kept" -gt 0 ]; then
  printf '\n%s draft branch(es) kept. They hold unapproved or superseded text;\n' "$kept"
  printf 'delete one with `git branch -D <name>` once the owner has no use for it.\n'
fi
