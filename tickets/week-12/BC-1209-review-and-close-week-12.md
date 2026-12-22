---
key: BC-1209
title: Review and close Week 12
epic: Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS
type: Story
status: To Do
priority: High
estimate: 30m
week: 12
folder: week-12/ship-it
---

# BC-1209: Review and close Week 12

**Epic:** Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 12` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] A push to main reaches production without manual steps
- [ ] One slow request can be traced end to end
- [ ] The dashboard shows p95 latency and error rate
- [ ] Stretch goal attempted (optional): An alert when the error rate passes 1% for 5 minutes
- [ ] `npm test` passes
- [ ] `npm run done -- w12` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-1209])

## Activity
- 2026-12-22: Created
