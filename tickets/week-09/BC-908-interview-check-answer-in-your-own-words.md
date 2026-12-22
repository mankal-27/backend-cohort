---
key: BC-908
title: Interview check: answer in your own words
epic: Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 9
folder: week-9/payments
---

# BC-908: Interview check: answer in your own words

**Epic:** Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Answer the Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths interview questions in `week-9/payments/README.md`, without looking at notes first. Then compare with the docs and fix anything wrong.

## Acceptance criteria

- [ ] Answered: Why is exactly-once delivery a myth, and what do we do instead?
- [ ] Answered: What problem does the outbox pattern solve?
- [ ] Answered: How do you handle two concurrent requests with the same idempotency key?

## Read first (official docs)

- [Stripe: Designing robust and predictable APIs with idempotency](https://stripe.com/blog/idempotency)
- [Stripe API: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- [microservices.io: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-908])

## Activity
- 2026-12-22: Created
