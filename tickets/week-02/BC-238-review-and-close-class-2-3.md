---
key: BC-238
title: Review and close Class 2.3
epic: Class 2.3: Validation with Zod, global error handling, async errors
type: Story
status: To Do
priority: High
estimate: 30m
week: 2
folder: week-2/2.3-errors
---

# BC-238: Review and close Class 2.3

**Epic:** Class 2.3: Validation with Zod, global error handling, async errors · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 2.3: Validation with Zod, global error handling, async errors. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 2.3` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Invalid input returns 400 with field-level messages
- [ ] Unknown errors return 500 without leaking internals
- [ ] Ctrl+C finishes in-flight requests before exiting
- [ ] Stretch goal attempted (optional): Map Postgres or Mongo duplicate-key errors to 409 automatically
- [ ] `npm test` passes
- [ ] `npm run done -- 2.3` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-238])

## Activity
- 2026-12-22: Created
