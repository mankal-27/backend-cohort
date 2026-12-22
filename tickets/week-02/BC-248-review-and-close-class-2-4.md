---
key: BC-248
title: Review and close Class 2.4
epic: Class 2.4: REST design: pagination, filtering, versioning
type: Story
status: To Do
priority: High
estimate: 30m
week: 2
folder: week-2/2.4-products-api
---

# BC-248: Review and close Class 2.4

**Epic:** Class 2.4: REST design: pagination, filtering, versioning · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 2.4: REST design: pagination, filtering, versioning. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 2.4` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Paging through all pages returns each product exactly once
- [ ] Invalid cursors return 400
- [ ] Unknown sort fields are rejected
- [ ] Stretch goal attempted (optional): Support sort by price ascending with a correct tie-breaker
- [ ] `npm test` passes
- [ ] `npm run done -- 2.4` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-248])

## Activity
- 2026-12-22: Created
