---
key: BC-143
title: naive.js: fs.readFile the whole file and aggregate. Watch it fail or…
epic: Class 1.4: Streams, buffers and backpressure
type: Task
status: Done
priority: Medium
estimate: 30m
week: 1
folder: week-1/1.4-streams
---

# BC-143: naive.js: fs.readFile the whole file and aggregate. Watch it fail or…

**Epic:** Class 1.4: Streams, buffers and backpressure · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 1.4: Streams, buffers and backpressure.

**Do this:** naive.js: fs.readFile the whole file and aggregate. Watch it fail or balloon

**Assignment goal:** Aggregate a 1 GB CSV in under 100 MB of RAM.

Work in `week-1/1.4-streams`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [x] The code for this step is in `week-1/1.4-streams` and runs without errors
- [x] Edge cases and errors are handled, not just the happy path
- [x] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Node: How to use streams](https://nodejs.org/en/learn/modules/how-to-use-streams)
- [Node: Backpressuring in streams](https://nodejs.org/en/learn/modules/backpressuring-in-streams)
- [Node API: Stream](https://nodejs.org/api/stream.html)

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-143])

## Activity
- 2026-12-22: Done
- 2026-12-22: Created
