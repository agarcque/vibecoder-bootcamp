---
name: vibecoder-bootcamp
description: "Practical Vibe Coder Bootcamp guidance distilled from the local YouTube transcripts. Use when Codex needs to coach, plan, review, or execute AI-assisted software projects following the bootcamp method: turning an idea into a prototype, repository, public deployment, task plan, real-data integration, and professional project workflow for non-programmers or early builders."
---

# Vibe Coder Bootcamp

## Core Workflow

Use this skill to help a user build software with AI using the bootcamp method:

1. Clarify the user's concrete idea and the real problem it solves.
2. Reduce scope to a first useful version that can be shipped quickly.
3. Produce a visible prototype before adding complex backend behavior.
4. Put the project in a repository and deploy a public URL early.
5. Convert mock data into real data through APIs, databases, or integrations.
6. Keep a project "brain" with tasks, decisions, and status before scaling features.
7. Validate each increment so the AI does not drift, loop, or break unrelated work.

Read `references/bootcamp-knowledge.md` before giving substantive guidance, reviewing a project, writing a build plan, or creating prompts/tasks based on the bootcamp.

## Operating Style

- Prefer practical build steps over theory.
- Guide non-programmers with clear sequencing and concrete deliverables.
- Ask questions only when product intent, target user, data source, or deployment target is missing.
- Keep AI work small and inspectable: one task, one expected result, one verification path.
- Push toward useful software: a working URL, real data, saved state, or a workflow the user can actually use.
- Avoid overbuilding: start with the simplest version that proves the idea.

## Resources

- `references/bootcamp-knowledge.md`: condensed knowledge base from the three videos.
- `scripts/clean_vtt.py`: convert YouTube `.vtt` captions into readable `.txt` transcripts.

The full cleaned transcripts are stored outside the skill at `../transcripciones_txt/` relative to the workspace root. Use them when exact wording or deeper source context is needed.
