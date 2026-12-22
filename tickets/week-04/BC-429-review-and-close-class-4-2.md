---
key: BC-429
title: Review and close Class 4.2
epic: Class 4.2: Prisma ORM, migrations, and the N+1 problem
type: Story
status: To Do
priority: High
estimate: 30m
week: 4
folder: week-4/4.2-prisma
---

# BC-429: Review and close Class 4.2

**Epic:** Class 4.2: Prisma ORM, migrations, and the N+1 problem · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 4.2: Prisma ORM, migrations, and the N+1 problem. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 4.2` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [ ] Query count drops from about 1,001 to 1 or 2
- [ ] Migrations apply from scratch on an empty database
- [ ] Stretch goal attempted (optional): Write the same endpoint with $queryRaw and compare
- [ ] `npm test` passes
- [ ] `npm run done -- 4.2` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-429])

## Activity
- 2026-12-22: Created
