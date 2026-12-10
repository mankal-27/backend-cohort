# Week 10: Proxies, Nginx, load balancing, horizontal scaling, CDNs

**Week 10** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Explain forward vs reverse proxies
- Load balance with Nginx and pick an algorithm
- Make an API stateless so it can scale out
- Load test and read the results

## The assignment

Nginx in front of 3 API replicas, load tested with k6.

## What to build

1. compose: 3 API replicas behind Nginx
2. Round-robin, then least_conn; passive health checks
3. Proxy WebSockets correctly (Upgrade headers)
4. Rate limiting and gzip at Nginx
5. k6 test at 1, 2 and 3 replicas: RPS and p95 in a table
6. Kill one replica during a test and record the errors

## Done when

- [ ] Throughput rises with replicas until a clear bottleneck
- [ ] Losing one replica causes only brief errors

## Stretch goals

- Cache GET responses at Nginx and measure the effect

## Interview check

Answer in your own words before moving on.

1. What is the difference between L4 and L7 load balancing?

   > _Your answer:_

2. What must be true of a service before you scale it horizontally?

   > _Your answer:_

3. Why look at p99 rather than average latency?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
