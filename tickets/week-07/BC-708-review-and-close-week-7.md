---
key: BC-708
title: Review and close Week 7
epic: Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks
type: Story
status: To Do
priority: High
estimate: 30m
week: 7
folder: week-7/redis
---

# BC-708: Review and close Week 7

**Epic:** Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 7: Redis in depth: data types, caching, TTLs, eviction, distributed locks. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 7` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] p99 drops on cached reads
- [ ] Updates are visible on the next read
- [ ] The limiter holds exactly under concurrent load
- [ ] Stretch goal attempted (optional): A sliding-window limiter with a sorted set, and a comparison
- [ ] `npm test` passes
- [ ] `npm run done -- w7` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-708])

## Activity
- 2026-12-22: Created
