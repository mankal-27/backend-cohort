# Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory

**Week 1** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Explain how require and import load and cache modules
- Ship a package that works from both CommonJS and ESM
- Describe V8's generational garbage collector
- Find and fix a memory leak with heap snapshots

## The assignment

A dual-format package, then a deliberate memory leak found and fixed.

## What to build

1. pkg/: a tiny library that works with both require and import, using the exports field
2. leak/server.js: a server that caches every response in a global Map and adds a listener per request
3. Load it with autocannon and log process.memoryUsage().heapUsed every 5 seconds
4. Take two heap snapshots (--inspect or v8.writeHeapSnapshot) and compare them
5. Fix the leak with a bounded LRU cache and remove the listeners
6. README.md: the retainer path you found, and memory before and after

## Done when

- [x] Both import and require of the package work in a test script
- [x] Heap grows steadily before the fix and stays flat after it
- [x] README names the object type that leaked and its retainer

## Stretch goals

- Run with --max-old-space-size=64 and capture the crash, then show the fix survives

## Interview check

Answer in your own words before moving on.

1. What are the main differences between require and import?

   > **Model answer (written by Claude):** `require` (CommonJS) loads synchronously, can be called anywhere at runtime, and returns the `module.exports` object, cached by path in `require.cache`. `import` (ES modules) is static: the import graph is resolved before any code runs, imports are live read-only bindings, top-level `await` works, and relative paths need file extensions. ESM can import CommonJS (the default import is `module.exports`), and on Node 22.12+ `require()` can load an ES module as long as it doesn't use top-level `await`.

2. How would you find a memory leak in a production Node service?

   > **Model answer (written by Claude):** First confirm it from metrics: heap used or RSS whose low point after each GC keeps rising over hours. Reproduce the traffic in staging if you can. Then take two heap snapshots from one instance taken out of rotation (`--heapsnapshot-signal=SIGUSR2` or `v8.writeHeapSnapshot()`), one after warm-up and one after more load, open them in Chrome DevTools' Comparison view, sort by size delta, and follow the Retainers chain of the biggest growth to the code holding the references. Snapshots pause the process and can double memory, so never trigger them on a live, load-balanced instance.

3. What is a WeakMap useful for?

   > **Model answer (written by Claude):** Attaching data to objects you don't own without keeping those objects alive, such as per-request metadata or a cache keyed by an object. A WeakMap holds its keys weakly: when nothing else references the key object, the GC can collect it and its entry disappears. A normal Map would keep every key alive forever. Keys must be objects, and a WeakMap can't be iterated or sized.

## My results

_Code and measurements in this section were written by Claude (`fixit`). Node v26.10.0, macOS._

### Package

`npm test` passes: `require('tiny-lib')` resolves to `index.cjs`, `import('tiny-lib')` to `index.mjs`, and both return the same `formatBytes` function.

### Commands I ran

```bash
PORT=3133 node leak/server-leaky.js      # then the same with leak/server.js
npx autocannon -c 10 -R 1000 -d 60 http://localhost:3133/
kill -USR2 <pid>                         # snapshot before and after the load

# stretch: small heap, unthrottled load
PORT=3133 node --max-old-space-size=64 leak/server-leaky.js
npx autocannon -c 50 -d 40 http://localhost:3133/
```

### Heap used (MB)

| Seconds under load | Before fix | After fix |
| --- | --- | --- |
| 5 | 10.3 | 10.2 |
| 15 | 28.4 | 12.8 |
| 30 | 60.5 | 33.2 |
| 45 | 71.6 | 25.4 |
| 60 | 84.7 | 27.6 |
| idle, after a snapshot forced GC | 74.5 | 4.5 |

At 60,010 requests the leaky server held 60,010 cache entries and 60,010 listeners. The fixed one held 500 and 0.

### Snapshot comparison (leaky server, before vs after load)

| Object type | Count delta | Size delta |
| --- | --- | --- |
| string | +121,268 | +65.8 MB |
| closure (the listener) | +60,008 | +3.4 MB |
| system / Context (what each closure captures) | +60,008 | +2.4 MB |

In the fixed server, strings grew by only 1,324 (0.56 MB).

**Leaked object type:** strings (the cached response bodies), plus one listener closure and its context per request.

**Retainer path:**

```
GC root -> module context -> cache (Map) -> table -> response body string
GC root -> module context -> bus (EventEmitter) -> _events -> invalidate (Array) -> closure -> context -> key
```

### Stretch: 64 MB heap

- Leaky: died after about 2 s with `FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory` (exit 134).
- Fixed: survived all 40 s (4.4 million requests), heap between 12.8 and 30.6 MB.

### What surprised me

_Your own words._

## Log

| Date | What I did |
| --- | --- |
| 2026-12-22 | `fixit`: Claude wrote the package, leaky and fixed servers, and measurements |
| 2026-12-24 | Interview model answers (written by Claude); class closed |
