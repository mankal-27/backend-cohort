---
key: BC-508
title: Review and close Week 5
epic: Week 5: Monorepos, Docker, docker-compose, multi-stage builds
type: Story
status: To Do
priority: High
estimate: 30m
week: 5
folder: week-5/monorepo
---

# BC-508: Review and close Week 5

**Epic:** Week 5: Monorepos, Docker, docker-compose, multi-stage builds · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 5: Monorepos, Docker, docker-compose, multi-stage builds. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 5` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Final image under 200 MB
- [ ] A code change rebuilds without reinstalling dependencies
- [ ] The API container stops in under 2 seconds on docker compose stop
- [ ] Stretch goal attempted (optional): Add a dev profile with hot reload through a bind mount
- [ ] `npm test` passes
- [ ] `npm run done -- w5` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-508])

## Activity
- 2026-12-22: Created
