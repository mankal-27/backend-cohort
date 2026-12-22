---
key: BC-115
title: retry(fn, attempts, baseDelay): exponential backoff, rethrows the last…
epic: Class 1.1: Async JavaScript: call stack, callbacks, promises, async/await
type: Task
status: Done
priority: Medium
estimate: 30m
week: 1
folder: week-1/1.1-async
---

# BC-115: retry(fn, attempts, baseDelay): exponential backoff, rethrows the last…

**Epic:** Class 1.1: Async JavaScript: call stack, callbacks, promises, async/await · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 1.1: Async JavaScript: call stack, callbacks, promises, async/await.

**Do this:** retry(fn, attempts, baseDelay): exponential backoff, rethrows the last error

**Assignment goal:** Build a small async utilities library and prove its behaviour with timings.

Work in `week-1/1.1-async`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [x] retry rethrows the final error after the last attempt
- [x] The code for this step is in `week-1/1.1-async` and runs without errors
- [x] Edge cases and errors are handled, not just the happy path
- [x] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [MDN Learn: Introducing asynchronous JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing)
- [MDN Learn: How to use promises](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises)
- [MDN Learn: Implementing a promise-based API](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Implementing_a_promise-based_API)

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-115])

## Activity
- 2026-12-22: Imported as Done (class already marked done)
- 2026-12-22: Created
