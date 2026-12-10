# Class 2.3: Validation with Zod, global error handling, async errors

**Week 2** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Validate every input at the boundary
- Separate operational errors from programmer errors
- Return one consistent error format
- Shut down gracefully on fatal errors

## The assignment

Typed errors and one error middleware for your API.

## What to build

1. AppError base class with ValidationError (400), Unauthorized (401), NotFound (404) and Conflict (409)
2. validate({ body, query, params }) middleware built on Zod
3. Global error handler returning problem-details JSON, with stack only in development
4. A request id on every request, included in logs and error responses
5. process handlers for unhandledRejection and SIGTERM that close the server cleanly

## Done when

- [ ] Invalid input returns 400 with field-level messages
- [ ] Unknown errors return 500 without leaking internals
- [ ] Ctrl+C finishes in-flight requests before exiting

## Stretch goals

- Map Postgres or Mongo duplicate-key errors to 409 automatically

## Interview check

Answer in your own words before moving on.

1. What is the difference between an operational error and a programmer error?

   > _Your answer:_

2. Why restart the process after an uncaught exception?

   > _Your answer:_

3. Where should validation happen, and why there?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
