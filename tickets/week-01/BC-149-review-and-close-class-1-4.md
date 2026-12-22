---
key: BC-149
title: Review and close Class 1.4
epic: Class 1.4: Streams, buffers and backpressure
type: Story
status: To Do
priority: High
estimate: 30m
week: 1
folder: week-1/1.4-streams
---

# BC-149: Review and close Class 1.4

**Epic:** Class 1.4: Streams, buffers and backpressure · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 1.4: Streams, buffers and backpressure. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 1.4` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] stream.js runs with --max-old-space-size=100 and RSS stays under 100 MB
- [ ] Totals match a small sample checked by hand
- [ ] An error in the middle (a corrupt row) is reported, not swallowed
- [ ] Stretch goal attempted (optional): Stream the aggregated results as an HTTP response with correct backpressure
- [ ] `npm test` passes
- [ ] `npm run done -- 1.4` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-149])

## Activity
- 2026-12-22: Created
