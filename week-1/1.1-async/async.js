const fs = require('node:fs')

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function readFileP(filepath){
    return new Promise((resolve, reject) => {
        fs.readFile(filepath, 'utf8', (err, data) => {
            if(err) return reject(err)
            resolve(data)
        })
    })
}

async function retry(fn, attempts = 3, baseDelay = 100){
    if (attempts < 1){
        throw new Error ('attempts must be greater than or equal to 1')
    }
    let lastError;

    for(let attempt = 1 ; attempt <= attempts; attempt++){
        try {
            return await fn(attempt)
        } catch (error) {
            lastError = error

            if (attempt === attempts){
                throw lastError
            }
            const delay = baseDelay * 2 ** (attempt - 1);
            await sleep(delay);
        }
    }
}

class TimeoutError extends Error {
  constructor(ms, message = `Operation timed out after ${ms}ms`) {
    super(message);
    this.name = 'TimeoutError';
    this.ms = ms;
  }
}

function withTimeout(promise, ms) {
  if (typeof ms !== 'number' || ms < 0 || Number.isNaN(ms)) {
    return Promise.reject(new TypeError('ms must be a non-negative number'));
  }

  let timerId;

  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => {
      reject(new TimeoutError(ms));
    }, ms);
  });

  return Promise.race([Promise.resolve(promise), timeoutPromise]).finally(() => {
    clearTimeout(timerId);
  });
}

module.exports = { sleep, readFileP, retry, withTimeout, TimeoutError }