# Week 8: Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues

**Week 8** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Explain when to use a queue instead of a direct call
- Build workers with retries, backoff and a DLQ
- Explain Kafka partitions, offsets and consumer groups
- Compare BullMQ, RabbitMQ and Kafka

## The assignment

An email worker with retries and a DLQ, then a Kafka version.

## What to build

1. The API enqueues a notification job in BullMQ
2. A worker sends email to Mailpit and fails randomly 30% of the time
3. Exponential backoff, 5 attempts, then a dead-letter queue
4. Admin endpoint to list and replay DLQ jobs
5. Kafka version: a topic with 3 partitions and a consumer group of 2; show a rebalance when one consumer stops
6. README comparing BullMQ, RabbitMQ and Kafka for this use case

## Done when

- [ ] No job is lost when the worker is killed mid-run
- [ ] Failed jobs land in the DLQ and can be replayed
- [ ] Rebalance is visible in the logs

## Stretch goals

- Per-user ordering by keying Kafka messages by user id

## Interview check

Answer in your own words before moving on.

1. When would you choose Kafka over RabbitMQ?

   > _Your answer:_

2. What is a dead-letter queue for?

   > _Your answer:_

3. How does Kafka guarantee ordering, and where does it stop?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
