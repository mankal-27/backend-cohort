---
key: BC-1007
title: Kill one replica during a test and record the errors
epic: Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs
type: Task
status: To Do
priority: Medium
estimate: 1.3h
week: 10
folder: week-10/scaling
---

# BC-1007: Kill one replica during a test and record the errors

**Epic:** Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs · **Type:** Task · **Priority:** Medium · **Estimate:** 1.3h

## Description

Part of Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs.

**Do this:** Kill one replica during a test and record the errors

**Assignment goal:** Nginx in front of 3 API replicas, load tested with k6.

Work in `week-10/scaling`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] Losing one replica causes only brief errors
- [ ] The code for this step is in `week-10/scaling` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Nginx: Beginner's guide](https://nginx.org/en/docs/beginners_guide.html)
- [Nginx: Using nginx as an HTTP load balancer](https://nginx.org/en/docs/http/load_balancing.html)
- [Cloudflare: What is load balancing?](https://www.cloudflare.com/learning/performance/what-is-load-balancing/)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1007])

## Activity
- 2026-12-22: Created
