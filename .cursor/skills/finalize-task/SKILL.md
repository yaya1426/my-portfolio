---
name: finalize-task
description: Finalizes a reviewed portfolio task. Merges its task branch into main, cleans up the branch, moves the task file from docs/tasks/todo/ to docs/tasks/done/, and sets its status to Done with dates and history. Step 4 of the task workflow. Use when the user asks to finalize, merge, close, or mark a task as done.
disable-model-invocation: true
---

# Finalize Task

Step 4 of 4 in the task workflow. Input: a task file in `docs/tasks/todo/`. If the user didn't name one, use the only task that is 🟣 Implemented. If there are several, ask.

## Workflow

```
- [ ] 1. Check preconditions
- [ ] 2. Final verification on the branch
- [ ] 3. Update the task file and move it to done/
- [ ] 4. Merge into main and clean up
- [ ] 5. Report
```

### 1. Check preconditions

Stop and tell the user if any of these fail. There are no exceptions:
- Status is 🟣 Implemented.
- Code Review is ✅ Approved. If the task was never reviewed or the review requested changes, stop and suggest `code-review-task`.
- `git status` is clean, and the task branch exists.

### 2. Final verification on the branch

```bash
git switch task/NN-short-name
git merge main          # bring in anything new on main; stop if a conflict isn't trivially clear
npm run lint
npm run build
```

Both `npm run lint` and `npm run build` must pass. If either fails, stop and report. Don't fix it here, and don't merge.

### 3. Update the task file and move it to done/

Cleanup on the branch:
- Remove anything that was only temporary for the task: debug code, placeholder files that are no longer needed, and `.gitkeep` files in folders that now have real files.
- Make sure `docs/portfolio.md` matches what was built. Tick the To-Do List items this task completed, and update the folder tree and decisions if they changed.

Status updates in the task file:
- Status: 🟢 Done, Merged: ✅ Yes, Merged On: today (`date +%F`).
- Status History row: `| YYYY-MM-DD | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |`.

Move the file and commit:

```bash
git mv docs/tasks/todo/NN-short-name.md docs/tasks/done/NN-short-name.md
git add -A
git commit -m "docs: finalize task NN"
```

### 4. Merge into main and clean up

```bash
git switch main
git merge --no-ff task/NN-short-name -m "merge: task NN short-name"
git branch -d task/NN-short-name
git log --oneline -5
git status
```

Never push. Leave pushing to the user.

### 5. Report

Confirm that the merge is done, the branch is deleted, the file is in `docs/tasks/done/`, and main is clean. Then suggest the next phase from the To-Do List in `docs/portfolio.md` as the next `plan-new-task`.
