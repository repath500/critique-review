# Critique Review Skill

`critique-review` is a free, open-source AI agent skill for rigorous code review. It gives coding agents a senior-reviewer workflow: inspect the diff first, read enough surrounding code to understand behavior, prioritize correctness and security over style, verify claims with tests or searches where possible, and publish findings before summary.

The skill is designed for Codex, Cursor, Claude, and other agent environments that can load Markdown skills.

## Install

Install with the Skills CLI:

```bash
npx skills add https://github.com/repath500/critique-review --skill critique-review
```

Or use the GitHub shorthand:

```bash
npx skills add repath500/critique-review --skill critique-review
```

Download the raw skill Markdown:

```bash
curl -L https://raw.githubusercontent.com/repath500/critique-review/main/critique-review/SKILL.md -o critique-review.md
```

## What It Does

- Reviews pull requests, local diffs, commits, patches, and repository changes.
- Starts with scope, diff shape, changed files, tests, and CI state.
- Builds a risk map around auth, tenant boundaries, data integrity, migrations, billing, concurrency, caching, public APIs, dependencies, and AI-agent behavior.
- Requires findings to be actionable, grounded in changed behavior, and specific enough to fix.
- Calibrates severity from `P0` through `P3`.
- Outputs findings first, followed by open questions, checks, verdict, and a short summary.

## Why This Exists

AI coding agents are getting very good at producing code, but review behavior often drifts into vague advice, style commentary, or plausible-sounding bugs that are not grounded in the diff. `critique-review` exists to tighten that loop.

The goal is not to make every agent sound harsher. The goal is to make review output more useful: fewer speculative findings, better file/line grounding, clearer severity, and a stronger distinction between blockers, questions, and residual risk.

Critique uses this style inside its own system because code review is a merge decision, not a writing exercise. A good review should help maintainers decide whether the change can ship.

## How It Compares

This is a portable skill, not a hosted review bot.

- Compared with broad code-quality checklist skills, `critique-review` is optimized for merge judgment: correctness, security, data integrity, tests, and operational risk come before general cleanup.
- Compared with PR-request or reviewer-routing skills, it focuses on the review artifact itself: what to inspect, what evidence matters, how to classify severity, and how to write findings authors can act on.
- Compared with hosted tools like CodeRabbit, GitHub Copilot code review, Cursor Bugbot, or similar services, this repo does not run infrastructure or post comments for you. It gives your chosen agent a disciplined review operating model that can travel across tools.
- Compared with linting or style guides, it filters out low-value comments unless they carry real correctness, maintenance, security, or test-confidence impact.

Use hosted review products when you want automation, GitHub checks, indexing, comments, and workflow integration. Use this skill when you want to improve the review behavior of an AI agent you already run.

## Repository Layout

```text
critique-review/
  SKILL.md
  agents/openai.yaml
  references/review-rubric.md
```

`SKILL.md` contains the core workflow. `references/review-rubric.md` is loaded only when a review needs deeper judgment around security, data integrity, concurrency, migrations, AI behavior, public API compatibility, or large mixed-purpose diffs.

## License

MIT. Use it, fork it, modify it, and pass it to your own agents.
