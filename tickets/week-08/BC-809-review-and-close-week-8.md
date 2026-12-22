---
key: BC-809
title: Review and close Week 8
epic: Week 8: Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues
type: Story
status: To Do
priority: High
estimate: 30m
week: 8
folder: week-8/notifications
---

# BC-809: Review and close Week 8

**Epic:** Week 8: Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 8: Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 8` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] No job is lost when the worker is killed mid-run
- [ ] Failed jobs land in the DLQ and can be replayed
- [ ] Rebalance is visible in the logs
- [ ] Stretch goal attempted (optional): Per-user ordering by keying Kafka messages by user id
- [ ] `npm test` passes
- [ ] `npm run done -- w8` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-809])

## Activity
- 2026-12-22: Created
