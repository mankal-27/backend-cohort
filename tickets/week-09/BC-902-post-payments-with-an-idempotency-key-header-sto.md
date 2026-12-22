---
key: BC-902
title: POST /payments with an Idempotency-Key header; store the key, a request…
epic: Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths
type: Task
status: To Do
priority: High
estimate: 1.3h
week: 9
folder: week-9/payments
---

# BC-902: POST /payments with an Idempotency-Key header; store the key, a request…

**Epic:** Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths · **Type:** Task · **Priority:** High · **Estimate:** 1.3h

## Description

Part of Week 9: Reliability: idempotency keys, outbox, sagas, exactly-once myths.

**Do this:** POST /payments with an Idempotency-Key header; store the key, a request hash and the response

**Assignment goal:** An idempotent payments endpoint and an outbox publisher.

Work in `week-9/payments`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-9/payments` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Stripe: Designing robust and predictable APIs with idempotency](https://stripe.com/blog/idempotency)
- [Stripe API: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- [microservices.io: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-902])

## Activity
- 2026-12-22: Created
