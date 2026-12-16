#!/usr/bin/env bash
# Publish this folder to the public GitHub repo; its workflow then deploys the site.
# Only this folder is sent, as a new commit on `main`: none of the parent repo's files or history.
# Usage: npm run deploy -- "What changed"
set -euo pipefail
cd "$(dirname "$0")/.."

repo=https://github.com/Reffler/isiaai.git
message=${1:-Update site}

export GIT_DIR; GIT_DIR=$(git rev-parse --absolute-git-dir)
export GIT_WORK_TREE=$PWD
GIT_INDEX_FILE=$(mktemp -u); export GIT_INDEX_FILE # a throwaway index, so your own staged changes stay as they are
trap 'rm -f "$GIT_INDEX_FILE"' EXIT

git add -A .
tree=$(git write-tree)

parent=()
if [ -n "$(git ls-remote "$repo" refs/heads/main)" ]; then
  git fetch -q "$repo" main
  parent=(-p "$(git rev-parse FETCH_HEAD)")
  if [ "$tree" = "$(git rev-parse 'FETCH_HEAD^{tree}')" ]; then echo 'Nothing new to publish.'; exit 0; fi
fi

# GitHub's no-reply address, so no private email ends up in the public history
export GIT_AUTHOR_EMAIL=88559687+Reffler@users.noreply.github.com GIT_COMMITTER_EMAIL=88559687+Reffler@users.noreply.github.com
commit=$(git commit-tree "$tree" ${parent[@]+"${parent[@]}"} -m "$message")
if [ -n "${DRY_RUN:-}" ]; then git ls-tree -r --name-only "$commit"; exit 0; fi
git push "$repo" "$commit:refs/heads/main"
