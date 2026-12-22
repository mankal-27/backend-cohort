---
key: BC-327
title: Review and close Class 3.2
epic: Class 3.2: Cookies, CORS, CSRF and the OWASP Top 10
type: Story
status: To Do
priority: High
estimate: 30m
week: 3
folder: week-3/3.2-security
---

# BC-327: Review and close Class 3.2

**Epic:** Class 3.2: Cookies, CORS, CSRF and the OWASP Top 10 · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 3.2: Cookies, CORS, CSRF and the OWASP Top 10. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 3.2` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Five exploit scripts succeed before and fail after
- [ ] Each fix is one focused commit with a message naming the vulnerability
- [ ] Stretch goal attempted (optional): Add an SSRF hole in an image-fetch endpoint and fix it with an allowlist
- [ ] `npm test` passes
- [ ] `npm run done -- 3.2` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-327])

## Activity
- 2026-12-22: Created
