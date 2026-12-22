---
key: BC-132
title: pkg/: a tiny library that works with both require and import, using the…
epic: Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory
type: Task
status: Done
priority: High
estimate: 30m
week: 1
folder: week-1/1.3-runtime
---

# BC-132: pkg/: a tiny library that works with both require and import, using the…

**Epic:** Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory · **Type:** Task · **Priority:** High · **Estimate:** 30m

## Description

Part of Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory.

**Do this:** pkg/: a tiny library that works with both require and import, using the exports field

**Assignment goal:** A dual-format package, then a deliberate memory leak found and fixed.

Work in `week-1/1.3-runtime`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [x] Both import and require of the package work in a test script
- [x] The code for this step is in `week-1/1.3-runtime` and runs without errors
- [x] Edge cases and errors are handled, not just the happy path
- [x] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Node API: CommonJS modules](https://nodejs.org/api/modules.html)
- [Node API: ECMAScript modules](https://nodejs.org/api/esm.html)
- [Node API: Packages](https://nodejs.org/api/packages.html)

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-132])

## Activity
- 2026-12-22: Done
- 2026-12-22: Imported as In Progress
- 2026-12-22: Created
