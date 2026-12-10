# Week 11: Database scaling: indexes, EXPLAIN, replication, sharding, partitioning

**Week 11** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Read EXPLAIN ANALYZE plans
- Design composite, partial and covering indexes
- Explain replication lag and read-your-writes
- Choose between partitioning and sharding

## The assignment

Make a 10M-row query 100x faster and prove it with EXPLAIN ANALYZE.

## What to build

1. Generate 10M orders with generate_series
2. Slow query: one user's orders by status, newest first, page of 20
3. Capture EXPLAIN (ANALYZE, BUFFERS) before
4. Add the right composite, partial or covering index and capture it after
5. Partition orders by month and show partition pruning in a plan
6. Streaming replica in compose; route read-only queries to it

## Done when

- [ ] At least 100x speed-up shown by the two plans
- [ ] Pruning visible in the plan
- [ ] README explains why the index works

## Stretch goals

- Measure replica lag under write load

## Interview check

Answer in your own words before moving on.

1. How do you read an EXPLAIN ANALYZE plan?

   > _Your answer:_

2. What is the difference between partitioning and sharding?

   > _Your answer:_

3. How do you handle read-your-writes with replicas?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
