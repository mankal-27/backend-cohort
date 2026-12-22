---
key: BC-1009
title: Review and close Week 10
epic: Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs
type: Story
status: To Do
priority: High
estimate: 30m
week: 10
folder: week-10/scaling
---

# BC-1009: Review and close Week 10

**Epic:** Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 10` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Throughput rises with replicas until a clear bottleneck
- [ ] Losing one replica causes only brief errors
- [ ] Stretch goal attempted (optional): Cache GET responses at Nginx and measure the effect
- [ ] `npm test` passes
- [ ] `npm run done -- w10` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1009])

## Activity
- 2026-12-22: Created
