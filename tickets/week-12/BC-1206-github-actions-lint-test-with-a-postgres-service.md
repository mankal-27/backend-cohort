---
key: BC-1206
title: GitHub Actions: lint, test with a Postgres service, build and push the…
epic: Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS
type: Task
status: To Do
priority: Medium
estimate: 1.3h
week: 12
folder: week-12/ship-it
---

# BC-1206: GitHub Actions: lint, test with a Postgres service, build and push the…

**Epic:** Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS · **Type:** Task · **Priority:** Medium · **Estimate:** 1.3h

## Description

Part of Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS.

**Do this:** GitHub Actions: lint, test with a Postgres service, build and push the image to GHCR

**Assignment goal:** A full pipeline: test, build, deploy, with dashboards.

Work in `week-12/ship-it`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-12/ship-it` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Google SRE book: Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/)
- [Pino](https://getpino.io)
- [Prometheus: Overview](https://prometheus.io/docs/introduction/overview/)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1206])

## Activity
- 2026-12-22: Created
