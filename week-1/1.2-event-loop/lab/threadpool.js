// Step 5: run 8 crypto.pbkdf2 calls at once and time each. Run with UV_THREADPOOL_SIZE=4 and =8.
//
// FIXES IN THIS FILE (study them in one place):
//   1. ITERATIONS 500_000 -> 5_000_000: one call took ~95 ms, so batches were hard to see. Now ~1 s.
//   2. SALT typo "bechmark" -> "benchmark".
//   3. Formatting: 2-space indent, semicolons, spaces around operators, consistent with the rest of the repo.
//
// TP-1 Prediction (written before running, assuming 1 call takes ~T where T ~ 0.6s-0.9s):
// - UV_THREADPOOL_SIZE=4: 2 batches of 4 calls.
//     Calls 1-4 finish around ~T (~600-900 ms).
//     Calls 5-8 wait for a thread to free up and finish around ~2T (~1200-1800 ms).
// - UV_THREADPOOL_SIZE=8: 1 batch of 8 calls (since your machine has 10 cores).
//     Calls 1-8 all start concurrently and finish around ~T (~600-900 ms).
//
// WHERE MY PREDICTION WENT WRONG (added after running):
//   The batch structure was right (2 waves with pool 4, 1 wave with pool 8). The size of T was wrong: with 500_000
//   iterations one call took ~95 ms, not 600-900 ms. With 8 threads the single wave also finished a bit later than
//   one call alone, because 8 threads share caches, memory bandwidth and mixed performance/efficiency cores.
//
// READ:
//   - UV_THREADPOOL_SIZE: https://nodejs.org/api/cli.html#uv_threadpool_sizesize
//   - crypto.pbkdf2: https://nodejs.org/api/crypto.html#cryptopbkdf2password-salt-iterations-keylen-digest-callback
//   - Don't block the event loop: https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop

const crypto = require('node:crypto');

const PASSWORD = 'secret-password';
// FIX: typo "bechmark" -> "benchmark". Why: readability, no effect on timing. See: https://nodejs.org/api/crypto.html#cryptopbkdf2password-salt-iterations-keylen-digest-callback
const SALT = 'fixed-salt-for-benchmark';
const DIGEST = 'sha512';
const KEYLEN = 64;

// FIX: 500_000 -> 5_000_000 iterations. Why: at ~95 ms per call the two batches (~95 ms and ~190 ms) were too close to
// scheduling noise; at ~1 s per call the wave pattern is obvious. See: https://nodejs.org/api/cli.html#uv_threadpool_sizesize
const ITERATIONS = 5_000_000;
const CALL_COUNT = 8;

// One shared start time, taken before any call is queued.
const startNs = process.hrtime.bigint();

function elapsedMs() {
  return (Number(process.hrtime.bigint() - startNs) / 1e6).toFixed(1);
}

// FIX: formatting only (2-space indent, semicolons, spacing). Why: matches the repo style and is easier to scan.
for (let i = 1; i <= CALL_COUNT; i++) {
  const callIndex = i;
  // Async pbkdf2: the work runs on the libuv thread pool; the callback runs later on the main thread.
  crypto.pbkdf2(PASSWORD, SALT, ITERATIONS, KEYLEN, DIGEST, (err) => {
    if (err) {
      throw err;
    }
    console.log(`Call ${callIndex}: ${elapsedMs()} ms`);
  });
}
