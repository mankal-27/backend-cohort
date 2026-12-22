---
key: BC-439
title: Review and close Class 4.3
epic: Class 4.3: Transactions, isolation levels and locking
type: Story
status: To Do
priority: High
estimate: 30m
week: 4
folder: week-4/4.3-double-spend
---

# BC-439: Review and close Class 4.3

**Epic:** Class 4.3: Transactions, isolation levels and locking · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 4.3: Transactions, isolation levels and locking. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 4.3` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] The naive version breaks the invariant under load
- [ ] All three fixes keep it under the same load
- [ ] README compares the three fixes for throughput
- [ ] Stretch goal attempted (optional): Cause a deadlock on purpose with A→B and B→A transfers, then fix it with lock ordering
- [ ] `npm test` passes
- [ ] `npm run done -- 4.3` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-439])

## Activity
- 2026-12-22: Created
