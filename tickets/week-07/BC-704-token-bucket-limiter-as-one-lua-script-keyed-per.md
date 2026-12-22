---
key: BC-704
title: Token-bucket limiter as one Lua script, keyed per user
epic: Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks
type: Task
status: To Do
priority: Medium
estimate: 1.5h
week: 7
folder: week-7/redis
---

# BC-704: Token-bucket limiter as one Lua script, keyed per user

**Epic:** Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks · **Type:** Task · **Priority:** Medium · **Estimate:** 1.5h

## Description

Part of Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks.

**Do this:** Token-bucket limiter as one Lua script, keyed per user

**Assignment goal:** A cache-aside layer and a token-bucket rate limiter.

Work in `week-7/redis`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-7/redis` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Redis documentation](https://redis.io/docs/latest/)
- [Redis University](https://university.redis.io)
- [AWS: Database caching strategies using Redis](https://docs.aws.amazon.com/whitepapers/latest/database-caching-strategies-using-redis/caching-patterns.html)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-704])

## Activity
- 2026-12-22: Created
