# Class 4.2: Prisma ORM, migrations, and the N+1 problem

**Week 4** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Model a schema and evolve it with migrations
- Load relations efficiently
- Detect and fix N+1 queries
- Know when to drop to raw SQL

## The assignment

Move the wallet to Prisma, then find and fix an N+1.

## What to build

1. schema.prisma for users, accounts and transfers; first migration
2. Seed 1,000 users with transfers
3. GET /users/with-transfers written naively, one query per user
4. Turn on query logging and count queries per request
5. Fix it with include, then again with a batched in-query; benchmark both
6. Add a column with a second, safe migration

## Done when

- [ ] Query count drops from about 1,001 to 1 or 2
- [ ] Migrations apply from scratch on an empty database

## Stretch goals

- Write the same endpoint with $queryRaw and compare

## Interview check

Answer in your own words before moving on.

1. What is the N+1 problem, and how do you detect it?

   > _Your answer:_

2. What is the difference between migrate dev and migrate deploy?

   > _Your answer:_

3. When would you write raw SQL instead of using the ORM?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
