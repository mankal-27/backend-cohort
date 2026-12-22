---
key: BC-701
title: Study the material: Week 7
epic: Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks
type: Story
status: To Do
priority: High
estimate: 1.5h
week: 7
folder: week-7/redis
---

# BC-701: Study the material: Week 7

**Epic:** Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks · **Type:** Story · **Priority:** High · **Estimate:** 1.5h

## Description

Learn the concepts behind Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks before writing code.

Work through the official reading list below, in order. Note one question per reading to ask in review.

## Acceptance criteria

- [ ] I can: choose the right Redis data type
- [ ] I can: implement cache-aside with invalidation
- [ ] I can: prevent cache stampedes
- [ ] I can: build an atomic rate limiter

## Read first (official docs)

- [Redis documentation](https://redis.io/docs/latest/)
- [Redis University](https://university.redis.io)
- [AWS: Database caching strategies using Redis](https://docs.aws.amazon.com/whitepapers/latest/database-caching-strategies-using-redis/caching-patterns.html)
- [Stripe: Scaling your API with rate limiters](https://stripe.com/blog/rate-limiters)
- [Martin Kleppmann: How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)
- [ioredis](https://github.com/redis/ioredis)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-701])

## Activity
- 2026-12-22: Created
