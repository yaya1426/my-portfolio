---
name: code-review-task
description: Reviews an implemented portfolio task against docs/nextjs-best-practices.md, the official Next.js docs in node_modules/next/dist/docs, and the folder structure in docs/portfolio.md. Verifies lint, build, and runtime, records findings in the task file, fixes blocking findings and re-reviews (up to 3 fix rounds), and updates its review status. Step 3 of the task workflow. Use when the user asks to review or code-review a task.
disable-model-invocation: true
---

# Code Review Task

Step 3 of 4 in the task workflow. Input: a task file in `docs/tasks/todo/` with status 🟣 Implemented, on its task branch.

## Workflow

```
- [ ] 1. Collect the diff
- [ ] 2. Run automated checks
- [ ] 3. Review against the checklist
- [ ] 3b. Fix blocking findings and re-review (max 3 rounds)
- [ ] 4. Record the result in the task file
- [ ] 5. Report
```

### 1. Collect the diff

```bash
git switch task/NN-short-name
git diff main...HEAD --stat
git diff main...HEAD
```

Read the task file (the **How**, the Definition of Done, and the Implementation Notes), `docs/portfolio.md`, and `docs/nextjs-best-practices.md`.

### 2. Run automated checks

```bash
npm run lint
npm run build
```

Record the route table from the build. Expected routes should be `○ Static` or `◐ Partial Prerender`. Start `npm run dev`, request every affected route, check the terminal for errors, hydration warnings, or Cache Components prerender insights, and stop the server.

### 3. Review against the checklist

For each changed file, check:

**Correctness**
- [ ] Does what the task's **How** and Definition of Done say. Nothing missing, nothing out of scope.
- [ ] No type errors, `any`, `@ts-ignore`, dead code, leftover `console.log`, or unused imports.
- [ ] Nothing that previously worked is broken. Check routes and components outside the diff that import changed files.

**Structure** (`docs/portfolio.md` section 4)
- [ ] Every file sits in its correct folder: routes in `app/`, reusable components in `components/{ui,layout,sections}/`, content in `data/`.
- [ ] Components get data as props. Only pages and route files import from `data/`.
- [ ] Imports use `@/`, with no deep relative paths and no imports from the wrong layer (for example `components/` importing from `app/`).
- [ ] `docs/portfolio.md` is updated if the structure or decisions changed.

**Next.js best practices**: go through every section of `docs/nextjs-best-practices.md` that applies to the diff. When in doubt, open the cited official doc in `node_modules/next/dist/docs/` and quote it in the finding.

Classify each finding:
- 🔴 **Blocking**: wrong, broken, breaks a best practice or the structure. Must be fixed before finalizing.
- 🟡 **Suggestion**: should improve but doesn't block.
- 🟢 **Nit**: optional polish.

### 3b. Fix and re-review (max 3 rounds)

If the review has any 🔴 finding, or a check in step 2 failed:
1. Fix every 🔴 finding on the task branch. Leave 🟡 and 🟢 for the report.
2. Commit the fixes (`fix: address review round N for task NN`).
3. Run step 2 again (lint, build, dev), then review the new diff with step 3 again.

Stop after 3 fix rounds. If 🔴 findings or failing checks remain after the third round, the result is ❌ Changes Requested.

### 4. Record the result

Add or replace a `## Code Review` section in the task file (above **Open questions / Notes**):

```markdown
## Code Review

**Date:** YYYY-MM-DD — **Result:** ✅ Approved | ❌ Changes Requested
**Fix rounds:** N

### Checks
- `npm run lint`: ✅/❌
- `npm run build`: ✅/❌ (routes: …)
- `npm run dev`: ✅/❌

### Findings
- 🔴 `path/to/file.tsx:12`: … (ref: `app/getting-started/….md`)
- 🟡 …
- 🟢 …
```

Then update the status:
- **Approved** (no 🔴): Code Review ✅ Approved, Reviewed On: today. Status stays 🟣 Implemented. Add a Status History row: `| YYYY-MM-DD | 🟣 Implemented | Code Review ✅ Approved |`.
- **Changes Requested** (any 🔴): set Code Review to ❌ Changes Requested and Status back to 🔵 In Progress. Add a Status History row: `| YYYY-MM-DD | 🔵 In Progress | Code Review ❌: N blocking findings |`.

Commit (`docs: code review for task NN`).

### 5. Report

Lead with the result and the number of fix rounds. List what each round fixed. If the result is ❌ Changes Requested, list the remaining 🔴 findings, each with file, problem, and attempted fix, and stop. Don't continue to `finalize-task`. If the result is Approved, list the 🟡 and 🟢 findings and say the next step is `finalize-task`.

Intermediate rounds don't change the task status. Only the final result does.
