# Class 3.1: Authentication: password hashing, sessions vs JWT

**Week 3** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Store passwords safely
- Compare sessions and JWTs honestly
- Implement access and refresh tokens with rotation
- Revoke tokens and detect refresh-token reuse

## The assignment

Signup and login with access and refresh tokens, built properly.

## What to build

1. POST /auth/signup and /auth/login with Zod validation and argon2id
2. Access JWT (15 min) in the response, refresh token (7 days) in an HttpOnly cookie
3. Refresh tokens stored hashed with a family id; rotate on /auth/refresh
4. Reuse of an old refresh token revokes the family
5. GET /me protected by middleware; POST /auth/logout
6. Simple per-IP login rate limit; tests for each flow

## Done when

- [ ] Passwords are never stored or logged in plain text
- [ ] A used refresh token fails the second time and revokes the family
- [ ] Login failures give the same message for wrong user and wrong password

## Stretch goals

- Add TOTP two-factor login

## Interview check

Answer in your own words before moving on.

1. Why not store a JWT in localStorage?

   > _Your answer:_

2. How do you revoke a JWT before it expires?

   > _Your answer:_

3. Compare bcrypt and argon2.

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
