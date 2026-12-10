# Class 2.1: HTTP in depth: methods, status codes, headers, keep-alive

**Week 2** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Read and write raw HTTP messages
- Choose correct methods and status codes
- Use caching headers and conditional requests
- Build an API with node:http alone

## The assignment

A Notes CRUD API with node:http only: no Express, no libraries.

## What to build

1. Route by method and path, including /notes/:id parameters
2. Parse JSON bodies yourself, with a 1 MB limit (413 beyond it) and 400 on bad JSON
3. Return correct status codes: 201 with Location, 200, 204, 400, 404, 405 with Allow
4. Add ETag on GET /notes/:id and answer 304 to If-None-Match
5. Write test.sh with curl -i calls covering every route

## Done when

- [ ] Every route returns the status code you can justify
- [ ] Oversized and malformed bodies are rejected cleanly
- [ ] Second GET with the ETag returns 304

## Stretch goals

- Add gzip when Accept-Encoding allows it

## Interview check

Answer in your own words before moving on.

1. Compare PUT, PATCH and POST on idempotency.

   > _Your answer:_

2. When do you return 401, and when 403?

   > _Your answer:_

3. How does keep-alive affect performance?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
