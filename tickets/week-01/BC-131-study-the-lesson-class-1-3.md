---
key: BC-131
title: Study the lesson: Class 1.3
epic: Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory
type: Story
status: Done
priority: High
estimate: 1h
week: 1
folder: week-1/1.3-runtime
---

# BC-131: Study the lesson: Class 1.3

**Epic:** Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory · **Type:** Story · **Priority:** High · **Estimate:** 1h

## Description

Learn the concepts behind Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory before writing code.

Read the lesson in the cohort tracker, one section at a time, and answer each "Check yourself" question before revealing it.

## Acceptance criteria

- [x] I can: explain how require and import load and cache modules
- [x] I can: ship a package that works from both CommonJS and ESM
- [x] I can: describe V8's generational garbage collector
- [x] I can: find and fix a memory leak with heap snapshots
- [x] Section read: Two module systems, and why
- [x] Section read: CommonJS: the wrapper and the cache
- [x] Section read: ES modules: static imports and live bindings
- [x] Section read: When CJS and ESM meet
- [x] Section read: Packages: type and exports
- [x] Section read: V8, the heap and the garbage collector
- [x] Section read: How memory leaks happen
- [x] Section read: Finding a leak with heap snapshots
- [x] Section read: Fixing leaks

## Read first (official docs)

- [Node API: CommonJS modules](https://nodejs.org/api/modules.html)
- [Node API: ECMAScript modules](https://nodejs.org/api/esm.html)
- [Node API: Packages](https://nodejs.org/api/packages.html)
- [V8 blog: Trash talk, the Orinoco garbage collector](https://v8.dev/blog/trash-talk)
- [Node: Understanding and tuning memory](https://nodejs.org/en/learn/diagnostics/memory)
- [Chrome DevTools: Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems)

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-131])

## Activity
- 2026-12-22: Done
- 2026-12-22: Imported as In Progress
- 2026-12-22: Created
