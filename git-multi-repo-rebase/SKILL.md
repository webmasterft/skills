---
name: git-multi-repo-rebase
description: >-
  Global skill that pulls and rebases multiple repositories (NEAMBC, neambc_static_web, seiumb_static_web) from their upstream branches, then merges the current branch of neambc_static_web into master and returns to the original branch.
---

# Git Multi‑Repo Rebase & Merge Skill

## Overview
This skill automates a common workflow across three repositories:
1. **NEAMBC** – pull from `development` and rebase the current branch on top.
2. **neambc_static_web** – pull from `master` and rebase the current branch on top.
3. **seiumb_static_web** – pull from `master` and rebase the current branch on top.
4. **neambc_static_web** – checkout `master`, merge the original branch into it, then switch back to the original branch.

The skill is installed globally (`~/.gemini/skills/`). The script `git-multi-repo-rebase.ps1` implements the actions.

## Dependencies
- No external skills required; uses the native `git` command‑line tool.

## Quick Start
```bash
# After copying the files to the global skill directory:
antigravity git-multi-repo-rebase
```
The skill will:
- Detect the repositories based on default paths (customizable via environment variables).
- Execute the steps sequentially, stopping on errors and reporting status.

## Workflow Steps
1. **Determine repository roots** (defaults, can be overridden via env vars):
   - `NEAMBC_ROOT` defaults to `C:/projects/NEAMBC`
   - `NEAMB_STATIC_ROOT` defaults to `C:/projects/neambc_static_web`
   - `SEIUMB_STATIC_ROOT` defaults to `C:/projects/seiumb_static_web`
2. **NEAMBC**
   ```bash
   cd "$NEAMBC_ROOT"
   git fetch origin development
   git rebase origin/development
   ```
3. **neambc_static_web**
   ```bash
   cd "$NEAMB_STATIC_ROOT"
   git fetch origin master
   git rebase origin/master
   ```
4. **seiumb_static_web**
   ```bash
   cd "$SEIUMB_STATIC_ROOT"
   git fetch origin master
   git rebase origin/master
   ```
5. **Merge neambc_static_web into master**
   ```bash
   cd "$NEAMB_STATIC_ROOT"
   CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
   git checkout master
   git merge --no-ff "$CURRENT_BRANCH"
   git push origin master
   git checkout "$CURRENT_BRANCH"
   ```
6. **Report** success or any conflicts that need manual resolution.

## Error Handling
- If a rebase encounters conflicts, the script aborts, prints the conflicting files, and stops further steps.
- Merge conflicts are reported similarly.
- The script checks for uncommitted changes before starting and aborts with a clear message if they exist.

## Configuration
Override repository locations via environment variables before invoking the skill, e.g.:
```bash
export NEAMB_STATIC_ROOT="D:/custom/neambc_static_web"
antigravity git-multi-repo-rebase
```

## Rate Limiting
No external APIs are called; only local `git` commands are used, so rate limiting is not applicable.

## Common Pitfalls
- **Uncommitted changes** – the script will refuse to run until you commit or stash them.
- **Missing remote `origin`** – ensure `origin` points to the correct remote repository.
- **Network connectivity** – if `git fetch` fails, the script aborts and reports the error.

---
