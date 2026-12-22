---
key: BC-322
title: Build a small orders API and plant: an injection, an IDOR on…
epic: Class 3.2: Cookies, CORS, CSRF and the OWASP Top 10
type: Task
status: To Do
priority: High
estimate: 30m
week: 3
folder: week-3/3.2-security
---

# BC-322: Build a small orders API and plant: an injection, an IDOR on…

**Epic:** Class 3.2: Cookies, CORS, CSRF and the OWASP Top 10 · **Type:** Task · **Priority:** High · **Estimate:** 30m

## Description

Part of Class 3.2: Cookies, CORS, CSRF and the OWASP Top 10.

**Do this:** Build a small orders API and plant: an injection, an IDOR on /orders/:id, mass assignment of role, CORS reflecting any origin with credentials, and no login rate limit

**Assignment goal:** Plant five holes in an API, exploit each one, then fix it.

Work in `week-3/3.2-security`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-3/3.2-security` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [MDN: Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)
- [MDN: Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-322])

## Activity
- 2026-12-22: Created
