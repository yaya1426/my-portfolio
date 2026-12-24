---
name: plan-new-task
description: Plans a new portfolio task file in docs/tasks/todo/ with the next free index and the project's What/Why/How/Open Questions template. Step 1 of the task workflow (plan-new-task → implement-task → code-review-task → finalize-task). Use when the user asks to plan, create, or write a new task.
disable-model-invocation: true
---

# Plan New Task

Step 1 of 4 in the task workflow. Output: one new file in `docs/tasks/todo/` with status 🟡 To Do. Do not write any code.

## Workflow

```
- [ ] 1. Read context
- [ ] 2. Compute the next index
- [ ] 3. Write the task file from the template
- [ ] 4. Report back
```

### 1. Read context

- `docs/portfolio.md`: decisions, folder structure, To-Do List phases, and section 11 (tasks system).
- Existing tasks in `docs/tasks/todo/` and `docs/tasks/done/`, so the new task doesn't overlap and matches their style.
- If the task maps to a To-Do List phase, cover that phase's checklist items.

### 2. Compute the next index

The index is global across `todo/` and `done/`:

```bash
ls docs/tasks/todo docs/tasks/done | grep -E '^[0-9]{2}-' | sort | tail -1
```

Next index = highest number + 1, zero-padded to two digits. If there are none, start at `01`. Never reuse a number.

File name: `NN-short-kebab-name.md`, for example `02-design-system.md`.

### 3. Write the task file

Use [template.md](template.md) exactly: same sections, same order.

- Language: Egyptian Arabic prose with English technical terms, matching `docs/tasks/done/01-project-setup.md`.
- **What is the problem?** What we're building and the current state.
- **Why is it a problem?** Why it's needed now and what breaks or blocks without it.
- **How should it be achieved?** Numbered, concrete steps: files to create or change (with paths that follow the folder structure in `docs/portfolio.md`), commands, and code sketches where useful. Follow `docs/nextjs-best-practices.md`. End with a **Definition of Done** checklist that the user can verify by hand. It must always include `npm run lint`, `npm run build`, and a `npm run dev` check.
- **Open questions / Notes:** every decision the user must make before implementation, each written as a question with the options and a recommendation. Unresolved questions block `implement-task`, so list every real one and leave out the trivial ones.
- Status: 🟡 To Do, Created = today (`date +%F`), and all other dates `—`. Branch = `task/NN-short-kebab-name` (it is created at implementation).

### 4. Report back

Tell the user the file path, a short summary, and the open questions they need to answer before running `implement-task`. Don't commit unless the user asks.
