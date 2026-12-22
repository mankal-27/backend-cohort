---
key: BC-1006
title: k6 test at 1, 2 and 3 replicas: RPS and p95 in a table
epic: Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs
type: Task
status: To Do
priority: Medium
estimate: 1.3h
week: 10
folder: week-10/scaling
---

# BC-1006: k6 test at 1, 2 and 3 replicas: RPS and p95 in a table

**Epic:** Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs · **Type:** Task · **Priority:** Medium · **Estimate:** 1.3h

## Description

Part of Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs.

**Do this:** k6 test at 1, 2 and 3 replicas: RPS and p95 in a table

**Assignment goal:** Nginx in front of 3 API replicas, load tested with k6.

Work in `week-10/scaling`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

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
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1006])

## Activity
- 2026-12-22: Created
