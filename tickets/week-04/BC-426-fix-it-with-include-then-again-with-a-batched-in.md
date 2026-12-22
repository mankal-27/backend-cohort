---
key: BC-426
title: Fix it with include, then again with a batched in-query; benchmark both
epic: Class 4.2: Prisma ORM, migrations, and the N+1 problem
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 4
folder: week-4/4.2-prisma
---

# BC-426: Fix it with include, then again with a batched in-query; benchmark both

**Epic:** Class 4.2: Prisma ORM, migrations, and the N+1 problem · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 4.2: Prisma ORM, migrations, and the N+1 problem.

**Do this:** Fix it with include, then again with a batched in-query; benchmark both

**Assignment goal:** Move the wallet to Prisma, then find and fix an N+1.

Work in `week-4/4.2-prisma`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-4/4.2-prisma` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Prisma documentation](https://www.prisma.io/docs)
- [Prisma: Query optimization](https://www.prisma.io/docs/orm/prisma-client/queries/query-optimization-performance)
- [Prisma: Transactions](https://www.prisma.io/docs/orm/prisma-client/queries/transactions)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-426])

## Activity
- 2026-12-22: Created
