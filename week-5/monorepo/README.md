# Week 5: Monorepos, Docker, docker-compose, multi-stage builds

**Week 5** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Structure a Node monorepo with shared packages
- Write small, secure Docker images
- Run a full stack locally with one command
- Understand layers and build caching

## The assignment

Dockerize the wallet: API, Postgres and Redis in one compose file.

## What to build

1. Turborepo with apps/api, packages/db (Prisma) and packages/config
2. Multi-stage Dockerfile: build stage, then a slim runtime as a non-root user
3. compose.yaml with api, postgres and redis, healthchecks and named volumes
4. Migrations run automatically on start
5. docker compose up starts everything from a clean clone

## Done when

- [ ] Final image under 200 MB
- [ ] A code change rebuilds without reinstalling dependencies
- [ ] The API container stops in under 2 seconds on docker compose stop

## Stretch goals

- Add a dev profile with hot reload through a bind mount

## Interview check

Answer in your own words before moving on.

1. Why does instruction order matter in a Dockerfile?

   > _Your answer:_

2. What does a multi-stage build buy you?

   > _Your answer:_

3. Why run as non-root, and how does PID 1 affect signal handling?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
