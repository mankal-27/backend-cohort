---
key: BC-901
title: Study the material: Week 9
epic: Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths
type: Story
status: To Do
priority: High
estimate: 1.5h
week: 9
folder: week-9/payments
---

# BC-901: Study the material: Week 9

**Epic:** Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths · **Type:** Story · **Priority:** High · **Estimate:** 1.5h

## Description

Learn the concepts behind Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths before writing code.

Work through the official reading list below, in order. Note one question per reading to ask in review.

## Acceptance criteria

- [ ] I can: make retried requests safe with idempotency keys
- [ ] I can: publish events reliably with the outbox pattern
- [ ] I can: coordinate multi-step work with sagas
- [ ] I can: explain why exactly-once delivery is a myth

## Read first (official docs)

- [Stripe: Designing robust and predictable APIs with idempotency](https://stripe.com/blog/idempotency)
- [Stripe API: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- [microservices.io: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html)
- [microservices.io: Polling publisher](https://microservices.io/patterns/data/polling-publisher.html)
- [microservices.io: Saga](https://microservices.io/patterns/data/saga.html)
- [Designing Data-Intensive Applications](https://dataintensive.net)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-901])

## Activity
- 2026-12-22: Created
