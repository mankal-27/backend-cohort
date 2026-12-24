---
key: BC-213
title: Parse JSON bodies yourself, with a 1 MB limit (413 beyond it) and 400…
epic: Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 2
folder: week-2/2.1-raw-http
---

# BC-213: Parse JSON bodies yourself, with a 1 MB limit (413 beyond it) and 400…

**Epic:** Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive.

**Do this:** Parse JSON bodies yourself, with a 1 MB limit (413 beyond it) and 400 on bad JSON

**Assignment goal:** A Notes CRUD API with node:http only: no Express, no libraries.

Work in `week-2/2.1-raw-http`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-2/2.1-raw-http` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- [MDN: HTTP messages](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
- [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-213])

## Activity
- 2026-12-22: Created
