# Class 3.2: Cookies, CORS, CSRF and the OWASP Top 10

**Week 3** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Configure cookies and CORS correctly
- Explain when CSRF is possible and how to stop it
- Recognise the OWASP Top 10 in Node code
- Exploit and then fix real vulnerabilities

## The assignment

Plant five holes in an API, exploit each one, then fix it.

## What to build

1. Build a small orders API and plant: an injection, an IDOR on /orders/:id, mass assignment of role, CORS reflecting any origin with credentials, and no login rate limit
2. exploits/: one script per hole that proves it works
3. Fix each hole and rerun the exploit script to show it now fails
4. Add helmet and review the headers it sets

## Done when

- [ ] Five exploit scripts succeed before and fail after
- [ ] Each fix is one focused commit with a message naming the vulnerability

## Stretch goals

- Add an SSRF hole in an image-fetch endpoint and fix it with an allowlist

## Interview check

Answer in your own words before moving on.

1. What is the difference between CORS and CSRF?

   > _Your answer:_

2. What is an IDOR and how do you prevent it?

   > _Your answer:_

3. What does SameSite=Lax protect against?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
