---
key: BC-909
title: Review and close Week 9
epic: Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths
type: Story
status: To Do
priority: High
estimate: 30m
week: 9
folder: week-9/payments
---

# BC-909: Review and close Week 9

**Epic:** Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 9` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] 10 identical requests produce one payment
- [ ] Killing the publisher mid-run loses no events and duplicates none
- [ ] Stretch goal attempted (optional): An order saga: reserve stock, charge, ship, with compensations
- [ ] `npm test` passes
- [ ] `npm run done -- w9` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-909])

## Activity
- 2026-12-22: Created
