---
key: BC-1207
title: Deploy to AWS on merge to main; write down the rollback steps
epic: Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS
type: Task
status: To Do
priority: Medium
estimate: 1.3h
week: 12
folder: week-12/ship-it
---

# BC-1207: Deploy to AWS on merge to main; write down the rollback steps

**Epic:** Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS · **Type:** Task · **Priority:** Medium · **Estimate:** 1.3h

## Description

Part of Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS.

**Do this:** Deploy to AWS on merge to main; write down the rollback steps

**Assignment goal:** A full pipeline: test, build, deploy, with dashboards.

Work in `week-12/ship-it`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] A push to main reaches production without manual steps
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
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1207])

## Activity
- 2026-12-22: Created
