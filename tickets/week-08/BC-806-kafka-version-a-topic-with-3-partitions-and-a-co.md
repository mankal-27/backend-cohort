---
key: BC-806
title: Kafka version: a topic with 3 partitions and a consumer group of 2…
epic: Week 8: Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues
type: Task
status: To Do
priority: Medium
estimate: 1.3h
week: 8
folder: week-8/notifications
---

# BC-806: Kafka version: a topic with 3 partitions and a consumer group of 2…

**Epic:** Week 8: Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues · **Type:** Task · **Priority:** Medium · **Estimate:** 1.3h

## Description

Part of Week 8: Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues.

**Do this:** Kafka version: a topic with 3 partitions and a consumer group of 2; show a rebalance when one consumer stops

**Assignment goal:** An email worker with retries and a DLQ, then a Kafka version.

Work in `week-8/notifications`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-8/notifications` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [BullMQ documentation](https://docs.bullmq.io)
- [RabbitMQ tutorials](https://www.rabbitmq.com/tutorials)
- [Apache Kafka: Introduction](https://kafka.apache.org/intro)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-806])

## Activity
- 2026-12-22: Created
