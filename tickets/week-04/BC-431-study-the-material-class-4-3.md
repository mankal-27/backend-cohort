---
key: BC-431
title: Study the material: Class 4.3
epic: Class 4.3: Transactions, isolation levels and locking
type: Story
status: To Do
priority: High
estimate: 1.5h
week: 4
folder: week-4/4.3-double-spend
---

# BC-431: Study the material: Class 4.3

**Epic:** Class 4.3: Transactions, isolation levels and locking · **Type:** Story · **Priority:** High · **Estimate:** 1.5h

## Description

Learn the concepts behind Class 4.3: Transactions, isolation levels and locking before writing code.

Work through the official reading list below, in order. Note one question per reading to ask in review.

## Acceptance criteria

- [ ] I can: explain ACID and Postgres MVCC
- [ ] I can: name the anomalies each isolation level allows
- [ ] I can: prevent lost updates and double spends
- [ ] I can: avoid and handle deadlocks

## Read first (official docs)

- [Postgres: Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [Postgres: MVCC introduction](https://www.postgresql.org/docs/current/mvcc-intro.html)
- [Postgres: Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- [Postgres: Explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html)
- [Designing Data-Intensive Applications](https://dataintensive.net)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-431])

## Activity
- 2026-12-22: Created
