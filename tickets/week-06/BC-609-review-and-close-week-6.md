---
key: BC-609
title: Review and close Week 6
epic: Week 6: WebSockets, pub/sub, scaling sockets across servers
type: Story
status: To Do
priority: High
estimate: 30m
week: 6
folder: week-6/chat
---

# BC-609: Review and close Week 6

**Epic:** Week 6: WebSockets, pub/sub, scaling sockets across servers · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 6: WebSockets, pub/sub, scaling sockets across servers. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 6` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Messages cross instances
- [ ] Unauthenticated connections are refused
- [ ] Killing a client is detected within 30 seconds
- [ ] Stretch goal attempted (optional): Typing indicators and read receipts
- [ ] `npm test` passes
- [ ] `npm run done -- w6` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-609])

## Activity
- 2026-12-22: Created
