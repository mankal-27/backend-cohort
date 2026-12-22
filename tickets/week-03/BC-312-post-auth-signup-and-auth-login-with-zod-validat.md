---
key: BC-312
title: POST /auth/signup and /auth/login with Zod validation and argon2id
epic: Class 3.1: Authentication: password hashing, sessions vs JWT
type: Task
status: To Do
priority: High
estimate: 30m
week: 3
folder: week-3/3.1-auth
---

# BC-312: POST /auth/signup and /auth/login with Zod validation and argon2id

**Epic:** Class 3.1: Authentication: password hashing, sessions vs JWT · **Type:** Task · **Priority:** High · **Estimate:** 30m

## Description

Part of Class 3.1: Authentication: password hashing, sessions vs JWT.

**Do this:** POST /auth/signup and /auth/login with Zod validation and argon2id

**Assignment goal:** Signup and login with access and refresh tokens, built properly.

Work in `week-3/3.1-auth`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-3/3.1-auth` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [OWASP: Password storage cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OWASP: Authentication cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP: Session management cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-312])

## Activity
- 2026-12-22: Created
