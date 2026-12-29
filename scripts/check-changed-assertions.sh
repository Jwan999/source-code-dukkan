#!/usr/bin/env bash
# Fails when a pull request changes or removes an assertion in an EXISTING test.
# Agents tend to loosen old tests until they agree with new code
# (for example toBe(3) -> toBeGreaterThanOrEqual(3)).
# A person who has checked the change can add the label "test-change-approved".
set -euo pipefail
base="${1:-origin/main}"
changed=$(git diff --unified=0 --diff-filter=M "$base"...HEAD -- '*.test.ts' | grep -E '^-[[:space:]]*(expect|await expect)\(' || true)
if [ -n "$changed" ]; then
  echo "These assertions in existing tests were changed or removed:"
  echo "$changed"
  echo "A person must check that the test still says what the business wants,"
  echo "then add the label test-change-approved to the pull request."
  exit 1
fi
echo "No existing assertions were changed."
