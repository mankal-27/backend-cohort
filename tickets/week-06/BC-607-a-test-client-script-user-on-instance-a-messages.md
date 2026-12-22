---
key: BC-607
title: A test client script: user on instance A messages user on instance B
epic: Week 6: WebSockets, pub/sub, scaling sockets across servers
type: Task
status: To Do
priority: Medium
estimate: 1.3h
week: 6
folder: week-6/chat
---

# BC-607: A test client script: user on instance A messages user on instance B

**Epic:** Week 6: WebSockets, pub/sub, scaling sockets across servers · **Type:** Task · **Priority:** Medium · **Estimate:** 1.3h

## Description

Part of Week 6: WebSockets, pub/sub, scaling sockets across servers.

**Do this:** A test client script: user on instance A messages user on instance B

**Assignment goal:** Real-time chat that works across 2 server instances via Redis pub/sub.

Work in `week-6/chat`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-6/chat` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [MDN: The WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- [RFC 6455: The WebSocket protocol](https://www.rfc-editor.org/rfc/rfc6455)
- [ws library](https://github.com/websockets/ws)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-607])

## Activity
- 2026-12-22: Created
