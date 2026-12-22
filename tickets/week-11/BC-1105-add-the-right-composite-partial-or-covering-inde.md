---
key: BC-1105
title: Add the right composite, partial or covering index and capture it after
epic: Week 11: Database scaling: indexes, EXPLAIN, replication, sharding, partitioning
type: Task
status: To Do
priority: Medium
estimate: 1.3h
week: 11
folder: week-11/db-scaling
---

# BC-1105: Add the right composite, partial or covering index and capture it after

**Epic:** Week 11: Database scaling: indexes, EXPLAIN, replication, sharding, partitioning · **Type:** Task · **Priority:** Medium · **Estimate:** 1.3h

## Description

Part of Week 11: Database scaling: indexes, EXPLAIN, replication, sharding, partitioning.

**Do this:** Add the right composite, partial or covering index and capture it after

**Assignment goal:** Make a 10M-row query 100x faster and prove it with EXPLAIN ANALYZE.

Work in `week-11/db-scaling`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-11/db-scaling` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Use The Index, Luke!](https://use-the-index-luke.com)
- [Postgres: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [Postgres: Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1105])

## Activity
- 2026-12-22: Created
