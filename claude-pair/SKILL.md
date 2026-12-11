---
name: claude-pair
description: >-
  Pair Antigravity with the local Claude Code CLI (`claude.exe`) for two-agent
  workflows: (1) read-only adversarial review of plans, ADRs, or diffs, and
  (2) delegated implementation where Antigravity plans/verifies and Claude
  writes the code. Use when the user asks to "review with Claude", "implement
  with Claude", "have Claude do X", or "work together with Claude".
---

# Claude CLI Pair Workflow (`claude-pair`)

Coordinates Antigravity (architect, orchestrator, verifier) with the local `claude` CLI (`claude.exe`) so both agents collaborate without stepping on each other's files.

## Prerequisites

Verify `claude` is available before invoking:
```powershell
Get-Command claude -ErrorAction SilentlyContinue
```
If missing, stop and inform the user.

## Mandatory CLI Guardrails (Windows PowerShell 5.1)

1. **Always close stdin:** prefix with `$null | claude -p ...` to skip the 3-second stdin wait.
2. **Always pass `--strict-mcp-config`:** skips loading unrelated MCP servers so startup stays fast.
3. **Always pass `--no-session-persistence`:** keeps delegated runs stateless.
4. **Never use `--permission-mode plan` with `-p`:** it can stall in non-interactive mode. Use `dontAsk` (read-only) or `acceptEdits` (implementation).
5. **Always scope file paths explicitly:** list the target files/directories in the prompt so Claude does not `Grep` across massive monorepos.
6. **Single-writer lock:** never edit files while a Claude implementation task is running. Wait for it to exit, then inspect `git diff`.
7. **Commits stay with Antigravity:** instruct Claude never to run `git commit` or `git push`.

---

## Mode 1: Read-Only Adversarial Review

Use when auditing a plan, ADR, or `git diff` against the real repository.

```powershell
$null | claude -p 'Review <target files> against the actual codebase. Scope checks ONLY to <explicit paths/dirs>. Do not scan the whole repo. Do not edit any files. Return concise findings structured as: Confirmed / Blockers / Gaps / Nits.' --model sonnet --strict-mcp-config --tools "Read,Glob,Grep" --permission-mode dontAsk --no-session-persistence --effort low
```

**Post-review step (mandatory):** Cross-check every blocker, gap, or nit Claude reports against the actual files on disk before accepting or applying it.

---

## Mode 2: Delegated Implementation (Claude Implements, Antigravity Verifies)

Use when the user wants Claude to write the code changes.

### Step 1 — Prepare a Tight Implementation Brief
Before invoking Claude, define:
- Exact files allowed to be created or modified
- Concrete requirements and acceptance criteria
- Explicit constraints (preserve existing conventions, do not touch unrelated files, do not commit)

### Step 2 — Run Claude in Scoped Write Mode

For pure file edits (safest default — Antigravity runs tests/builds afterward):
```powershell
$null | claude -p '<implementation brief with exact file paths and acceptance criteria. Do not run git commit.>' --model sonnet --strict-mcp-config --tools "Read,Edit,Write,Glob,Grep" --permission-mode acceptEdits --no-session-persistence --effort medium
```

When Claude also needs to run focused tests or linters itself:
```powershell
$null | claude -p '<implementation brief>' --model sonnet --strict-mcp-config --tools "Read,Edit,Write,Glob,Grep,Bash" --allowedTools "Read,Edit,Write,Glob,Grep,Bash(npm run test:*),Bash(npm run lint:*)" --permission-mode dontAsk --no-session-persistence --effort medium
```

> Switch `--model sonnet` to `--model opus` (and `--effort high`) only when the task is deeply architectural or the user explicitly requests Opus.

### Step 3 — Verify & Gate (Antigravity)
Once Claude exits:
1. Run `git status` and `git diff` to verify only intended files were touched and no unintended regressions were introduced.
2. Run the project's lint, unit tests, and build/verification gates.
3. If issues are found, either fix minor nits directly or send a follow-up targeted brief to Claude.
4. Report the verified diff and test results to the user.
