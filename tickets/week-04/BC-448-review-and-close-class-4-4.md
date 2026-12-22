---
key: BC-448
title: Review and close Class 4.4
epic: Class 4.4: Testing: Vitest, Supertest, test databases
type: Story
status: To Do
priority: High
estimate: 30m
week: 4
folder: week-4/4.4-wallet-tests
---

# BC-448: Review and close Class 4.4

**Epic:** Class 4.4: Testing: Vitest, Supertest, test databases · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 4.4: Testing: Vitest, Supertest, test databases. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 4.4` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Tests pass from a clean clone with one command
- [ ] Coverage at least 80% of lines
- [ ] The concurrency test fails if you revert the 4.3 fix
- [ ] Stretch goal attempted (optional): Run the tests in GitHub Actions with a Postgres service container
- [ ] `npm test` passes
- [ ] `npm run done -- 4.4` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-448])

## Activity
- 2026-12-22: Created
