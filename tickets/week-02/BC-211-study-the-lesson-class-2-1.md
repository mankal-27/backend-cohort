---
key: BC-211
title: Study the lesson: Class 2.1
epic: Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive
type: Story
status: In Progress
priority: High
estimate: 1h
week: 2
folder: week-2/2.1-raw-http
---

# BC-211: Study the lesson: Class 2.1

**Epic:** Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive · **Type:** Story · **Priority:** High · **Estimate:** 1h

## Description

Learn the concepts behind Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive before writing code.

Read Chapter 5 in the cohort tracker (Class 2.1 module page), one section at a time, and answer each "Check yourself" question before revealing it.

## Acceptance criteria

- [ ] I can: read and write raw HTTP messages
- [ ] I can: choose correct methods and status codes
- [ ] I can: use caching headers and conditional requests
- [ ] I can: build an API with node:http alone
- [ ] Section read: HTTP is just text over a connection
- [ ] Section read: Methods: safe and idempotent
- [ ] Section read: Status codes APIs actually use
- [ ] Section read: Headers that shape the body
- [ ] Section read: node:http: the request and the response
- [ ] Section read: Routing by hand, and 405
- [ ] Section read: Caching and conditional requests: ETag and 304
- [ ] Section read: Keep-alive: reusing connections
- [ ] Section read: Common mistakes

## Read first (official docs)

- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- [MDN: HTTP messages](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
- [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- [MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
- [Node: Anatomy of an HTTP transaction](https://nodejs.org/en/learn/modules/anatomy-of-an-http-transaction)
- [RFC 9110: HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-211])

## Activity
- 2026-12-24: Started
- 2026-12-24: Updated to point at the new Chapter 5 lesson
- 2026-12-22: Created
