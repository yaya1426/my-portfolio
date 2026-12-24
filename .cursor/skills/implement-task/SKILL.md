---
name: implement-task
description: Implements a planned portfolio task from docs/tasks/todo/. Stops if a lower-numbered task is still open or any open question is unanswered, works on a task branch, follows the folder structure in docs/portfolio.md, and updates the task's status (In Progress → Implemented). Step 2 of the task workflow. Use when the user asks to start, implement, or build a task.
disable-model-invocation: true
---

# Implement Task

Step 2 of 4 in the task workflow. Input: a task file in `docs/tasks/todo/`. If the user didn't name one, use the lowest-numbered task there.

## Workflow

```
- [ ] 1. Check preconditions (blocking)
- [ ] 2. Start: branch + status 🔵 In Progress
- [ ] 3. Implement
- [ ] 4. Verify the Definition of Done
- [ ] 5. Finish: status 🟣 Implemented + commit
```

### 1. Check preconditions (blocking)

Read the whole task file, `docs/portfolio.md`, and `docs/nextjs-best-practices.md`.

Stop and tell the user, without changing anything, if either of these is true:
- A task with a lower number (`NN`) is still in `docs/tasks/todo/`. Name it. Tasks run in order.
- Any item under **Open questions / Notes** is still a question with no `**Decision:** …`. List each unanswered question with its options, recommendation first.

Never pick an answer on the user's behalf, and write no code until every question has an answer. Once the user answers, write each answer back into the task file: turn the question into a decision (`**Decision:** …`), and update the **How** steps if the answer changes them.

- If a decision changes a project-wide decision (stack, structure, design), also update `docs/portfolio.md`, including its "قرارات لسه مفتوحة" list.

### 2. Start

```bash
git status            # must be clean; if not, stop and ask
git switch main
git switch -c task/NN-short-name
```

Update the task file. Status: 🔵 In Progress, Started: today (`date +%F`), Branch: the branch name. Add a Status History row: `| YYYY-MM-DD | 🔵 In Progress | بدأنا التنفيذ |`.

### 3. Implement

- Follow the **How** steps in order.
- Follow the folder structure in `docs/portfolio.md` section 4. Routes go in `app/`, reusable components in `components/{ui,layout,sections}/`, and content and images in `data/`. Pages read from `data/` and pass data to components as props.
- Follow `docs/nextjs-best-practices.md`. For any Next.js API you're unsure about, read the matching guide in `node_modules/next/dist/docs/` before writing code. This Next version differs from training data.
- Use only built-in Next features unless the task says otherwise. A new dependency needs the user's approval and a line in `docs/portfolio.md`.
- If you add a folder, change the structure, or make a new convention, update `docs/portfolio.md` (folder tree + decisions) in the same task.
- Commit in logical steps with Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `style:`).

### 4. Verify

Run all of these and fix anything that fails before moving on:

```bash
npm run lint
npm run build
```

Then start `npm run dev`, request every affected route (expect 200), check the terminal for errors or Cache Components prerender insights, and stop the server. Tick each **Definition of Done** item that was actually verified. Leave unverifiable items unticked and say why.

### 5. Finish

Add an `## Implementation Notes` section (above **Open questions / Notes**) that covers:
- What was actually done, with versions where relevant.
- Any deviation from the **How**, and why.
- Files and folders added.

Update the status. Status: 🟣 Implemented, Implemented: ✅ Yes, Implemented On: today. Add a Status History row: `| YYYY-MM-DD | 🟣 Implemented | … |`.

Commit (`docs: mark task NN as implemented`). Tell the user what was done, any deviations, how to try it, and that the next step is `code-review-task`. Stay on the task branch and don't merge.
