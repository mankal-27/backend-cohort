// Step 5: run 8 crypto.pbkdf2 calls at once and time each. Run with UV_THREADPOOL_SIZE=4 and =8.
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
const SALT = 'fixed-salt-for-benchmark';
const DIGEST = 'sha512';
const KEYLEN = 64;

const ITERATIONS = 5_000_000;
const CALL_COUNT = 8;

// One shared start time, taken before any call is queued.
const startNs = process.hrtime.bigint();

function elapsedMs() {
  return (Number(process.hrtime.bigint() - startNs) / 1e6).toFixed(1);
}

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
