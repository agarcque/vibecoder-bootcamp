# Bootcamp Knowledge Base

## Sources

- `Videos.txt`: original YouTube links.
- `../transcripciones_txt/Vibe Coder Bootcamp Dia 1 [AdFa1bkqpZE].es-orig.txt`
- `../transcripciones_txt/Vibe Coder Bootcamp Dia 2 [RvNUtDBs44Q].es-orig.txt`
- `../transcripciones_txt/Vibe Coder - Clase de Resumen y Dudas [HCCkvPNlvYg].es-orig.txt`

## Central Thesis

The bootcamp teaches that non-programmers can build useful software with AI if they follow a method. The main failure mode is letting the AI lead the process: it fixes one thing, breaks another, loops for hours, and the builder loses control. The antidote is sequence, scope, context, task management, and verification.

Build from idea to production in controlled layers:

1. Define a useful idea, preferably something the builder personally needs.
2. Make a simple prototype or frontend with mock data.
3. Deploy it publicly so the work becomes concrete.
4. Add a project brain: tasks, decisions, scope, and implementation order.
5. Replace mock data with real data through APIs, databases, or services.
6. Validate each change and keep the system working as features grow.

## Day 1: From Idea To Public Prototype

Day 1 demonstrates building real software with AI live, from zero to a public URL. The emphasis is not on a perfect app; it is on changing the user's belief from "I do not know how to program" to "I can build a first working version."

Use these principles:

- Start with a narrow, visible project. A portfolio, internal dashboard, CRM slice, automation, or financial tracker is better than a broad platform.
- Use AI to generate a first design/prototype, but keep the goal specific.
- Mock data is acceptable early. It proves layout, workflow, and user value before the complexity of real integrations.
- Publish early through a repository and hosting/deployment flow. A visible URL is a milestone because it forces concrete progress.
- Treat the first version as proof of capability, not the final product.

Recommended day-1 deliverable:

- A defined idea.
- A simple frontend or landing/tool surface.
- A GitHub repository or equivalent source-control location.
- A public deployment URL.
- A short list of next tasks.

## Day 2: Professionalize The Project

Day 2 starts from the deployed prototype and moves toward professional project structure. The example evolves from a finance portfolio with mock data into a system that can use real-time market data.

Use these principles:

- Move from prototype to project management before adding complexity.
- Create a "project brain" using a task system such as Linear, Trello, GitHub Issues, or another structured tracker.
- Break work into tasks that both humans and AI agents can understand.
- Separate frontend polish from backend/data concerns.
- Replace fake values with real APIs only after the interface and expected behavior are clear.
- Use agile/sprint concepts when a team is involved; solo builders can still use a simple ordered task queue.

For each feature task, capture:

- Goal: what user-visible outcome should change.
- Context: current app state, files, APIs, data models, and constraints.
- Steps: implementation sequence small enough for AI to execute.
- Acceptance: how to verify it works.
- Risks: what should not be broken.

## Summary And Q&A Session

The summary session reinforces learning by reviewing student projects and explaining autonomous AI agents. The teaching style is intentionally practical and somewhat Socratic: users learn by trying, pausing, revisiting recordings, and debugging with guidance.

Use these principles:

- Show and review real projects, not only abstract lessons.
- Give feedback based on the user's actual business, workflow, or personal need.
- Encourage users to start even if they know little technically.
- Expect repetition: pause, replay, rebuild, and improve.
- A useful first project is stronger proof than a certificate.
- The user must commit time; AI reduces friction but does not remove the need to think.

Agent concepts from the session:

- An AI agent needs a goal, tools, context, memory/state, and a feedback loop.
- The builder should understand which part is the interface, data, automation, orchestration, or deployment.
- Voice tools, WhatsApp flows, and other interfaces are channels; the core is still the task loop plus reliable context.

## Coaching Pattern

When guiding a user, use this structure:

1. Ask for the idea in one sentence and the target user.
2. Identify the first workflow that would create value.
3. Propose the smallest shippable version.
4. Define the data needed: mock first, real later.
5. Choose the initial stack based on the existing project; do not force a stack.
6. Create tasks in implementation order.
7. Build or instruct one task at a time.
8. Verify locally and, when relevant, through a public deployment.

Useful prompts to generate project clarity:

- "Describe the app as: user, problem, action, result."
- "What would make this useful even if it only had one screen?"
- "Which data can be fake today and which must be real?"
- "What is the first URL or demo you can show someone?"
- "What task can AI complete in under 30 minutes without guessing?"

## Review Checklist

Use this checklist when reviewing a bootcamp-style project:

- The idea is specific and tied to a real user or business workflow.
- The first version is small enough to ship quickly.
- The project has a repository or clear source location.
- There is a visible URL or a clear path to deployment.
- Mock data is labeled and has a plan to become real data.
- Tasks are tracked outside the chat or in a durable document.
- AI instructions include context, constraints, expected output, and verification.
- The user can explain what changed after each AI-assisted step.
- The next task does not depend on undefined architecture.

## Common Failure Modes

- Trying to build the whole product before proving one workflow.
- Asking AI for large changes without context.
- Letting AI fix errors repeatedly without inspecting what changed.
- Mixing design, backend, deployment, and data integration in one request.
- Adding real APIs before the UI and expected behavior are stable.
- Treating the chat as the only project memory.
- Measuring progress by generated code rather than by working software.

## Preferred Response Style

When using this knowledge, respond like a practical build coach:

- Be direct and concrete.
- Use numbered implementation steps.
- Name the next artifact: prompt, task list, repo change, prototype, API integration, deployment, or review notes.
- Keep confidence high but avoid promising outcomes without verification.
- Tie advice back to shipping useful software, not learning tools for their own sake.
