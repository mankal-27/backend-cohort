# Class 2.4: REST design: pagination, filtering, versioning

**Week 2** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Design resource URLs and responses consistently
- Explain why offset pagination breaks at scale
- Implement opaque cursor (keyset) pagination
- Plan versioning for breaking changes

## The assignment

A cursor-paginated products API, with a test that proves offset breaks.

## What to build

1. Seed 10,000 products (SQLite or Postgres)
2. GET /v1/products?limit=&cursor=&category=&minPrice=&sort=
3. Opaque cursor, next_cursor in the response, limit capped at 100
4. A test that inserts rows while paging and shows offset duplicates but cursor does not
5. openapi.yaml describing the endpoint

## Done when

- [ ] Paging through all pages returns each product exactly once
- [ ] Invalid cursors return 400
- [ ] Unknown sort fields are rejected

## Stretch goals

- Support sort by price ascending with a correct tie-breaker

## Interview check

Answer in your own words before moving on.

1. Why use cursor pagination over offset?

   > _Your answer:_

2. How do you paginate when sorting by a non-unique column?

   > _Your answer:_

3. How would you ship a breaking change to a public API?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
