# Class 4.4: Testing: Vitest, Supertest, test databases

**Week 4** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Decide what to unit test and what to integration test
- Test HTTP endpoints against a real database
- Keep tests isolated and repeatable
- Test concurrency, not just happy paths

## The assignment

Reach 80% coverage on the wallet with meaningful tests.

## What to build

1. Vitest and Supertest set up, with Postgres from docker compose or Testcontainers
2. Unit tests for transfer rules and token helpers
3. Integration tests for signup, login, refresh and transfers
4. A concurrency test that runs 50 parallel transfers and checks the invariant
5. Coverage report at 80% or more; npm test runs everything

## Done when

- [ ] Tests pass from a clean clone with one command
- [ ] Coverage at least 80% of lines
- [ ] The concurrency test fails if you revert the 4.3 fix

## Stretch goals

- Run the tests in GitHub Actions with a Postgres service container

## Interview check

Answer in your own words before moving on.

1. Which tests should hit a real database, and which should not?

   > _Your answer:_

2. Should you mock the database? Defend your answer.

   > _Your answer:_

3. What makes tests flaky, and how do you fix it?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
