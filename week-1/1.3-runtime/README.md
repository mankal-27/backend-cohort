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

- [ ] Both import and require of the package work in a test script
- [ ] Heap grows steadily before the fix and stays flat after it
- [ ] README names the object type that leaked and its retainer

## Stretch goals

- Run with --max-old-space-size=64 and capture the crash, then show the fix survives

## Interview check

Answer in your own words before moving on.

1. What are the main differences between require and import?

   > _Your answer:_

2. How would you find a memory leak in a production Node service?

   > _Your answer:_

3. What is a WeakMap useful for?

   > _Your answer:_

## My results

### Commands I ran

```bash
```

### Heap used (MB)

| Seconds under load | Before fix | After fix |
| --- | --- | --- |
| 0 | | |
| 15 | | |
| 30 | | |
| 45 | | |
| 60 | | |

### Snapshot comparison

| Object type | Count delta | Size delta |
| --- | --- | --- |
| | | |

**Leaked object type:**

**Retainer path:**

### What surprised me

## Log

| Date | What I did |
| --- | --- |
| | |
