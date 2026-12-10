# Class 4.3: Transactions, isolation levels and locking

**Week 4** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Explain ACID and Postgres MVCC
- Name the anomalies each isolation level allows
- Prevent lost updates and double spends
- Avoid and handle deadlocks

## The assignment

Reproduce a double-spend race condition, then fix it three ways.

## What to build

1. Naive transfer: read the balance, check it, then write
2. race.js: fire 50 concurrent transfers from one account and show money created or lost
3. Fix 1: atomic conditional UPDATE
4. Fix 2: SELECT ... FOR UPDATE with a fixed lock order
5. Fix 3: Serializable isolation with automatic retry on error 40001
6. An invariant check: the sum of all balances never changes

## Done when

- [ ] The naive version breaks the invariant under load
- [ ] All three fixes keep it under the same load
- [ ] README compares the three fixes for throughput

## Stretch goals

- Cause a deadlock on purpose with A→B and B→A transfers, then fix it with lock ordering

## Interview check

Answer in your own words before moving on.

1. Which isolation level prevents lost updates in Postgres?

   > _Your answer:_

2. Compare SELECT FOR UPDATE with optimistic locking.

   > _Your answer:_

3. How do you avoid deadlocks?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
