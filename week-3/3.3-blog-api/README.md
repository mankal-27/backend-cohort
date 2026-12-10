# Class 3.3: MongoDB: data modelling, embedding vs referencing, aggregation

**Week 3** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Model data around how it is read
- Decide between embedding and referencing
- Write aggregation pipelines
- Use indexes and explain()

## The assignment

A blog API whose schema you can defend.

## What to build

1. Users, posts and comments: choose embed or reference for each, and justify it in the README
2. CRUD endpoints for posts and comments
3. Aggregations: top 5 authors by comments in the last 30 days, tag counts, posts with comment counts via $lookup
4. Add indexes and compare explain('executionStats') before and after

## Done when

- [ ] README explains every modelling decision
- [ ] Aggregations return correct results on seeded data
- [ ] explain shows IXSCAN instead of COLLSCAN after indexing

## Stretch goals

- Add cursor pagination to the posts feed

## Interview check

Answer in your own words before moving on.

1. When do you embed, and when do you reference?

   > _Your answer:_

2. What does $lookup cost compared with a SQL join?

   > _Your answer:_

3. Why does compound index field order matter?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
