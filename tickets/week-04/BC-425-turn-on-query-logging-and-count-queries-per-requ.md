---
key: BC-425
title: Turn on query logging and count queries per request
epic: Class 4.2: Prisma ORM, migrations, and the N+1 problem
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 4
folder: week-4/4.2-prisma
---

# BC-425: Turn on query logging and count queries per request

**Epic:** Class 4.2: Prisma ORM, migrations, and the N+1 problem · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 4.2: Prisma ORM, migrations, and the N+1 problem.

**Do this:** Turn on query logging and count queries per request

**Assignment goal:** Move the wallet to Prisma, then find and fix an N+1.

Work in `week-4/4.2-prisma`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] Query count drops from about 1,001 to 1 or 2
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
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-425])

## Activity
- 2026-12-22: Created
