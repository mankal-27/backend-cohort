---
key: BC-506
title: docker compose up starts everything from a clean clone
epic: Week 5: Monorepos, Docker, docker-compose, multi-stage builds
type: Task
status: To Do
priority: Medium
estimate: 1.5h
week: 5
folder: week-5/monorepo
---

# BC-506: docker compose up starts everything from a clean clone

**Epic:** Week 5: Monorepos, Docker, docker-compose, multi-stage builds · **Type:** Task · **Priority:** Medium · **Estimate:** 1.5h

## Description

Part of Week 5: Monorepos, Docker, docker-compose, multi-stage builds.

**Do this:** docker compose up starts everything from a clean clone

**Assignment goal:** Dockerize the wallet: API, Postgres and Redis in one compose file.

Work in `week-5/monorepo`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The API container stops in under 2 seconds on docker compose stop
- [ ] The code for this step is in `week-5/monorepo` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [npm: Workspaces](https://docs.npmjs.com/cli/using-npm/workspaces)
- [Turborepo documentation](https://turborepo.com/docs)
- [Docker: Get started](https://docs.docker.com/get-started/)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-506])

## Activity
- 2026-12-22: Created
