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

- [x] stream.js runs with --max-old-space-size=100 and RSS stays under 100 MB
- [x] Totals match a small sample checked by hand
- [x] An error in the middle (a corrupt row) is reported, not swallowed

## Stretch goals

- Stream the aggregated results as an HTTP response with correct backpressure

## Interview check

Answer in your own words before moving on.

1. What is backpressure, and what happens if you ignore it?

   > **Model answer (written by Claude):** Backpressure is the signal a slow consumer sends a fast producer to pause. In Node, `writable.write()` returns `false` once the stream's buffer passes its `highWaterMark`; the producer should stop and wait for `'drain'`. `pipeline` and `for await` do this for you. If you ignore it, unwritten data piles up in memory: RSS grows with the input size, GC works harder, latency rises, and eventually the process dies with "heap out of memory".

2. Why prefer pipeline over pipe?

   > **Model answer (written by Claude):** `.pipe()` handles backpressure but not errors. If one stream in a `.pipe()` chain fails, the others are not destroyed, so file handles and buffers leak and the chain can hang. `pipeline` forwards the first error, destroys every stream in the chain, and gives you one promise (from `node:stream/promises`) to `await` and `try/catch`. In this assignment, the corrupt row rejected the whole pipeline with one clear error.

3. How would you stream a large database export to an HTTP response?

   > **Model answer (written by Claude):** Read rows with a database cursor or streaming query instead of loading them all (for example a Postgres cursor, or a MongoDB cursor's `.stream()`). Turn each row into CSV or NDJSON in a Transform, optionally gzip it, and connect it all with `pipeline(dbStream, toCsv, gzip, res)`. Set `Content-Type`, `Content-Disposition` and `Content-Encoding`, and leave out `Content-Length` (chunked transfer). Backpressure then pauses the database reads when the client is slow, and if the client disconnects, `pipeline` destroys the cursor so the query stops.

## My results

_The code for stream.js and its tests was written by Claude at my request (24 Dec). Measured on Node v22.24.0, in Claude's Linux VM on my Mac._

### Generating the file

`node gen.js` wrote `data/sales.csv`: 1,073,741,837 bytes (1 GB), 33,607,592 lines, in 41.8 s.

### Naive vs stream on the same 1 GB file

| Run | Result | Time | Peak RSS |
| --- | --- | --- | --- |
| `node naive.js` | Fails at once: `RangeError: Invalid string length` (1 GB is longer than V8's maximum string) | 0.4 s | n/a |
| `node --max-old-space-size=100 naive.js` | Crashes: `JavaScript heap out of memory` | n/a | n/a |
| `node --max-old-space-size=100 stream.js` (run 1) | 33,607,591 rows summed | 8.25 s | 82.4 MiB |
| `node --max-old-space-size=100 stream.js` (run 2) | 33,607,591 rows summed | 13.31 s | 82.2 MiB |

RSS sampled every second in run 2: 68.1, then 81.7 to 81.8 MiB for the rest of the run. It stays flat however big the file gets, because only one 64 KB chunk plus the running totals are in memory.

### Totals (from data/results.json.gz)

| Category | Total |
| --- | --- |
| books | 2,100,286,374.44 |
| games | 2,100,370,576.70 |
| food | 2,100,454,778.96 |
| toys | 2,100,538,172.55 |

Amounts are summed in integer cents, so 33 million additions don't build up floating-point error.

### Correctness checks

- `npm test`: 5 tests in `stream.test.js` pass, including a row split across two chunks, a last line without a newline, a `€` split across two chunks, and the hand-checked totals for `fixtures/sample.csv` (books 15.60, games 40.01, food 107.25, toys 19.99).
- `node stream.js fixtures/corrupt.csv` prints `Corrupt row at line 3: bad amount "not-a-number"` and exits with code 1.
- A failed run no longer truncates the previous results: output goes to `results.json.gz.tmp` and is renamed only when the pipeline succeeds.

## Log

| Date | What I did |
| --- | --- |
| 2026-12-22 | gen.js and naive.js |
| 2026-12-24 | stream.js and tests (written by Claude), 1 GB measurements, README |
