---
key: BC-1109
title: Review and close Week 11
epic: Week 11: Database scaling: indexes, EXPLAIN, replication, sharding, partitioning
type: Story
status: To Do
priority: High
estimate: 30m
week: 11
folder: week-11/db-scaling
---

# BC-1109: Review and close Week 11

**Epic:** Week 11: Database scaling: indexes, EXPLAIN, replication, sharding, partitioning · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 11: Database scaling: indexes, EXPLAIN, replication, sharding, partitioning. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 11` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] At least 100x speed-up shown by the two plans
- [ ] Pruning visible in the plan
- [ ] README explains why the index works
- [ ] Stretch goal attempted (optional): Measure replica lag under write load
- [ ] `npm test` passes
- [ ] `npm run done -- w11` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1109])

## Activity
- 2026-12-22: Created
