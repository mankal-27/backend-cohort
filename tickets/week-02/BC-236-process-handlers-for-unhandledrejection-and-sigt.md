---
key: BC-236
title: process handlers for unhandledRejection and SIGTERM that close the…
epic: Class 2.3: Validation with Zod, global error handling, async errors
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 2
folder: week-2/2.3-errors
---

# BC-236: process handlers for unhandledRejection and SIGTERM that close the…

**Epic:** Class 2.3: Validation with Zod, global error handling, async errors · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 2.3: Validation with Zod, global error handling, async errors.

**Do this:** process handlers for unhandledRejection and SIGTERM that close the server cleanly

**Assignment goal:** Typed errors and one error middleware for your API.

Work in `week-2/2.3-errors`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-2/2.3-errors` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Zod documentation](https://zod.dev)
- [Express: Error handling](https://expressjs.com/en/guide/error-handling.html)
- [Node API: Errors](https://nodejs.org/api/errors.html)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-236])

## Activity
- 2026-12-22: Created
