---
slug: claude-code-interview-questions
date: "2026-12-22"
title: "Claude Code interview questions and answers (with commands)"
seoTitle: "Claude Code Interview Questions and Answers (2027)"
description: "16 Claude Code interview questions with answers checked against the official docs: CLAUDE.md, permission modes, hooks, skills, subagents, MCP, context and how to review AI-written code."
excerpt: "Teams now ask how you work with coding agents. Here are 16 Claude Code questions, with answers checked against the official docs in December 2026."
tag: "AI engineer"
tool: "/tools/interview-question-predictor"
keywords:
  - "claude code interview questions"
  - "claude code interview questions and answers"
  - "claude md file"
  - "claude code hooks"
  - "claude code subagents"
  - "ai coding agent interview questions"
tldr:
  - "Know what each part is for: CLAUDE.md for guidance, hooks for rules that must always run, skills for repeatable tasks, subagents for separate context, MCP for outside tools."
  - "CLAUDE.md is context, not enforcement. To block an action every time, use a PreToolUse hook."
  - "The question that decides it is how you check the agent's work: small changes, tests, reading the diff and limited permissions."
faqs:
  - q: "What is Claude Code?"
    a: "An agentic coding tool from Anthropic. It reads your codebase, edits files, runs commands and works with your development tools. It's available in the terminal, IDEs, a desktop app and the browser."
  - q: "What is CLAUDE.md used for?"
    a: "Persistent instructions Claude reads at the start of a session, such as build commands, coding standards and project structure. It's treated as guidance, not enforced rules."
  - q: "What is the difference between a hook and CLAUDE.md?"
    a: "CLAUDE.md guides the model, which may not follow it every time. A hook runs automatically at a set point, so it can enforce a rule, such as blocking edits to a folder."
  - q: "What is the difference between a skill and a subagent?"
    a: "A skill is a set of instructions loaded when needed. A subagent is a separate worker with its own context window that returns a summary."
---

**What interviewers want to know:** can you get useful work from a coding agent without shipping its mistakes? Commands matter less than judgement. These answers were checked against the [official docs](https://code.claude.com/docs/en/overview) in December 2026.

| Feature | Use it for | Enforced? |
|---|---|---|
| **CLAUDE.md** | Project guidance and conventions | No |
| **Hooks** | Rules that must run every time | Yes |
| **Skills** | Repeatable tasks and checklists | No |
| **Subagents** | Side work in a separate context | No |
| **MCP servers** | Connecting outside tools and data | Permissions apply |

![Which Claude Code feature to use: guidance, rules, repeatable tasks, separate work or outside tools](/blog-images/claude-code-interview-questions/features.png "Five features, five different jobs")

<!-- cta -->

## Core concepts

### 1. How is Claude Code different from autocomplete?
Autocomplete suggests the next lines. An agent plans, edits several files, runs commands, reads the results and tries again.

### 2. What belongs in CLAUDE.md?
Build and test commands, conventions, and facts that aren't obvious from the code. Keep it short: it's loaded every session and uses context.

### 3. Where can CLAUDE.md live?
In the project (`./CLAUDE.md`), in your home folder (`~/.claude/CLAUDE.md`) for all projects, in `CLAUDE.local.md` for private notes, or set organisation-wide.

### 4. What are permission modes?
They set what runs without asking. `default` asks before most changes, `acceptEdits` allows file edits, `plan` is for exploring before editing, and `auto` uses background safety checks. `bypassPermissions` skips almost all checks and is meant only for isolated containers or VMs.

### 5. When would you use plan mode?
For unfamiliar code or a change across many files. Agreeing on the approach first is cheaper than fixing a large wrong diff.

## Customising it

### 6. What is a hook?
An action that runs automatically at a point in the lifecycle, such as `PreToolUse`, `PostToolUse` or `Stop`.

### 7. How would you stop edits to a protected folder?
With a `PreToolUse` hook that checks the path and exits with code 2, which blocks the call. A line in CLAUDE.md only asks.

### 8. What is a skill?
A `SKILL.md` file with instructions for a task, such as a release checklist. Its body loads only when used, so it costs little until then.

### 9. When do you use a subagent?
When a side task would flood your main context, such as searching hundreds of files. It works separately and returns a summary.

### 10. How do you connect an outside tool?
Through MCP:

```bash
claude mcp add --transport http notion https://mcp.notion.com/mcp
```

Only connect servers you trust. See [MCP interview questions](/blog/mcp-interview-questions).

## Working well with it

### 11. How do you write a good request?
Give the goal, the constraints, the relevant files and how to verify it. "Fix the login bug" is weak. "Login fails for emails with capitals; add a failing test, then fix it in `auth.py`" is strong.

### 12. What do you do when a long session gets worse?
Start fresh with a short summary. Old output crowds the context. This is [context engineering](/blog/context-engineering-vs-prompt-engineering).

### 13. How do you review its code?
Read the diff, run the tests, and check edge cases, security and new dependencies. If you can't explain it, don't merge it.

### 14. What wouldn't you give it?
Production credentials, destructive commands without approval, or secrets in a prompt.

### 15. How do you know it's helping the team?
Look at time to merge, defects that reach production, and review time. Lines of code tells you nothing.

### 16. Tell me about a time it was wrong.
Have a real example: what it did, how you caught it, and what you changed, such as adding a test or a hook.

## Practise this

Take a small open-source bug. Ask the agent for a plan, have it write a failing test, then the fix. Explain each step aloud. It's good practice for an [AI coding interview](/blog/ai-coding-interview-2027).
