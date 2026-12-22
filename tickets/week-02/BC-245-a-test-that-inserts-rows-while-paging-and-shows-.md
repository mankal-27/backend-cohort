---
key: BC-245
title: A test that inserts rows while paging and shows offset duplicates but…
epic: Class 2.4: REST design: pagination, filtering, versioning
type: Task
status: To Do
priority: Medium
estimate: 30m
week: 2
folder: week-2/2.4-products-api
---

# BC-245: A test that inserts rows while paging and shows offset duplicates but…

**Epic:** Class 2.4: REST design: pagination, filtering, versioning · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 2.4: REST design: pagination, filtering, versioning.

**Do this:** A test that inserts rows while paging and shows offset duplicates but cursor does not

**Assignment goal:** A cursor-paginated products API, with a test that proves offset breaks.

Work in `week-2/2.4-products-api`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [ ] The code for this step is in `week-2/2.4-products-api` and runs without errors
- [ ] Edge cases and errors are handled, not just the happy path
- [ ] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Microsoft: Web API design best practices](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)
- [Slack Engineering: Evolving API pagination at Slack](https://slack.engineering/evolving-api-pagination-at-slack/)
- [Google AIP-158: Pagination](https://google.aip.dev/158)

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-245])

## Activity
- 2026-12-22: Created
