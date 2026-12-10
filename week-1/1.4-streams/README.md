# Class 1.4: Streams, buffers and backpressure

**Week 1** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Use readable, writable, transform and duplex streams
- Explain backpressure and highWaterMark
- Process files far larger than memory
- Handle stream errors with pipeline

## The assignment

Aggregate a 1 GB CSV in under 100 MB of RAM.

## What to build

1. gen.js: stream-write a 1 GB CSV (id, category, amount, date) without holding it in memory
2. naive.js: fs.readFile the whole file and aggregate. Watch it fail or balloon
3. stream.js: a Transform that splits lines (handling rows split across chunks) and sums amount per category
4. Wire it with pipeline, and gzip a results file with zlib
5. Log process.memoryUsage().rss every second
6. README.md: memory and time for naive vs stream

## Done when

- [ ] stream.js runs with --max-old-space-size=100 and RSS stays under 100 MB
- [ ] Totals match a small sample checked by hand
- [ ] An error in the middle (a corrupt row) is reported, not swallowed

## Stretch goals

- Stream the aggregated results as an HTTP response with correct backpressure

## Interview check

Answer in your own words before moving on.

1. What is backpressure, and what happens if you ignore it?

   > _Your answer:_

2. Why prefer pipeline over pipe?

   > _Your answer:_

3. How would you stream a large database export to an HTTP response?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
