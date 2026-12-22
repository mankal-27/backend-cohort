---
key: BC-229
title: Review and close Class 2.2
epic: Class 2.2: Express: routing, the middleware chain, the request lifecycle
type: Story
status: To Do
priority: High
estimate: 30m
week: 2
folder: week-2/2.2-mini-express
---

# BC-229: Review and close Class 2.2

**Epic:** Class 2.2: Express: routing, the middleware chain, the request lifecycle · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 2.2: Express: routing, the middleware chain, the request lifecycle. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 2.2` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Middleware runs in registration order
- [ ] A thrown or next(err) error reaches the error handler
- [ ] The Notes API passes the same tests as in 2.1
- [ ] Stretch goal attempted (optional): Router mounting: app.use('/api', router)
- [ ] `npm test` passes
- [ ] `npm run done -- 2.2` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-229])

## Activity
- 2026-12-22: Created
