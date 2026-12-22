---
key: BC-218
title: Review and close Class 2.1
epic: Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive
type: Story
status: To Do
priority: High
estimate: 30m
week: 2
folder: week-2/2.1-raw-http
---

# BC-218: Review and close Class 2.1

**Epic:** Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 2.1` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Every route returns the status code you can justify
- [ ] Oversized and malformed bodies are rejected cleanly
- [ ] Second GET with the ETag returns 304
- [ ] Stretch goal attempted (optional): Add gzip when Accept-Encoding allows it
- [ ] `npm test` passes
- [ ] `npm run done -- 2.1` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-218])

## Activity
- 2026-12-22: Created
