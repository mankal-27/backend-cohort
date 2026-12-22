---
key: BC-319
title: Review and close Class 3.1
epic: Class 3.1: Authentication: password hashing, sessions vs JWT
type: Story
status: To Do
priority: High
estimate: 30m
week: 3
folder: week-3/3.1-auth
---

# BC-319: Review and close Class 3.1

**Epic:** Class 3.1: Authentication: password hashing, sessions vs JWT · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 3.1: Authentication: password hashing, sessions vs JWT. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 3.1` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Passwords are never stored or logged in plain text
- [ ] A used refresh token fails the second time and revokes the family
- [ ] Login failures give the same message for wrong user and wrong password
- [ ] Stretch goal attempted (optional): Add TOTP two-factor login
- [ ] `npm test` passes
- [ ] `npm run done -- 3.1` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-319])

## Activity
- 2026-12-22: Created
