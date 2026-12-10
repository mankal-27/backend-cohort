# Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks

**Week 7** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Choose the right Redis data type
- Implement cache-aside with invalidation
- Prevent cache stampedes
- Build an atomic rate limiter

## The assignment

A cache-aside layer and a token-bucket rate limiter.

## What to build

1. Cache-aside on GET /products/:id with TTL plus jitter, invalidated on update
2. Stampede protection with a short Redis lock (SET NX PX)
3. Token-bucket limiter as one Lua script, keyed per user
4. X-RateLimit-Limit, -Remaining and Retry-After headers
5. Benchmark with autocannon: hit rate and p99 with and without the cache

## Done when

- [ ] p99 drops on cached reads
- [ ] Updates are visible on the next read
- [ ] The limiter holds exactly under concurrent load

## Stretch goals

- A sliding-window limiter with a sorted set, and a comparison

## Interview check

Answer in your own words before moving on.

1. Cache-aside vs write-through: when do you choose each?

   > _Your answer:_

2. What is a cache stampede and how do you prevent it?

   > _Your answer:_

3. Why must a rate limiter be atomic?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
