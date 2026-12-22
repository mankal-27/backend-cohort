---
key: BC-433
title: race.js: fire 50 concurrent transfers from one account and show money…
epic: Class 4.3: Transactions, isolation levels and locking
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 4
folder: week-4/4.3-double-spend
---

# BC-433: race.js: fire 50 concurrent transfers from one account and show money…

**Epic:** Class 4.3: Transactions, isolation levels and locking · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 4.3: Transactions, isolation levels and locking.

**Do this:** race.js: fire 50 concurrent transfers from one account and show money created or lost

**Assignment goal:** Reproduce a double-spend race condition, then fix it three ways.

Work in `week-4/4.3-double-spend`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-4/4.3-double-spend` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Postgres: Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [Postgres: MVCC introduction](https://www.postgresql.org/docs/current/mvcc-intro.html)
- [Postgres: Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-433])

## Activity
- 2026-12-22: Created
