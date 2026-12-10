# Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths

**Week 9** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Make retried requests safe with idempotency keys
- Publish events reliably with the outbox pattern
- Coordinate multi-step work with sagas
- Explain why exactly-once delivery is a myth

## The assignment

An idempotent payments endpoint and an outbox publisher.

## What to build

1. POST /payments with an Idempotency-Key header; store the key, a request hash and the response
2. Concurrent duplicates: the second waits or gets 409 while the first is in progress
3. Same key with a different body returns 422
4. Outbox table written in the same transaction as the payment
5. Publisher polls with FOR UPDATE SKIP LOCKED and pushes to your queue
6. Consumer records processed event ids and ignores duplicates

## Done when

- [ ] 10 identical requests produce one payment
- [ ] Killing the publisher mid-run loses no events and duplicates none

## Stretch goals

- An order saga: reserve stock, charge, ship, with compensations

## Interview check

Answer in your own words before moving on.

1. Why is exactly-once delivery a myth, and what do we do instead?

   > _Your answer:_

2. What problem does the outbox pattern solve?

   > _Your answer:_

3. How do you handle two concurrent requests with the same idempotency key?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
