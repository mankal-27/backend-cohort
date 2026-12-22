---
key: BC-445
title: A concurrency test that runs 50 parallel transfers and checks the…
epic: Class 4.4: Testing: Vitest, Supertest, test databases
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 4
folder: week-4/4.4-wallet-tests
---

# BC-445: A concurrency test that runs 50 parallel transfers and checks the…

**Epic:** Class 4.4: Testing: Vitest, Supertest, test databases · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 4.4: Testing: Vitest, Supertest, test databases.

**Do this:** A concurrency test that runs 50 parallel transfers and checks the invariant

**Assignment goal:** Reach 80% coverage on the wallet with meaningful tests.

Work in `week-4/4.4-wallet-tests`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The concurrency test fails if you revert the 4.3 fix
- [ ] The code for this step is in `week-4/4.4-wallet-tests` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Vitest: Getting started](https://vitest.dev/guide/)
- [Vitest: Mocking](https://vitest.dev/guide/mocking)
- [Vitest: Coverage](https://vitest.dev/guide/coverage)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-445])

## Activity
- 2026-12-22: Created
