#!/usr/bin/env node
// Daily helpers: next, today, push, done. No dependencies.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const MODULES = [["1.1", "Class 1.1", "Async JavaScript: call stack, callbacks, promises, async/await", "week-1/1.1-async"], ["1.2", "Class 1.2", "The event loop, microtasks and the libuv thread pool", "week-1/1.2-event-loop"], ["1.3", "Class 1.3", "The Node runtime: CommonJS vs ESM, V8, garbage collection, memory", "week-1/1.3-runtime"], ["1.4", "Class 1.4", "Streams, buffers and backpressure", "week-1/1.4-streams"], ["2.1", "Class 2.1", "HTTP in depth: methods, status codes, headers, keep-alive", "week-2/2.1-raw-http"], ["2.2", "Class 2.2", "Express: routing, the middleware chain, the request lifecycle", "week-2/2.2-mini-express"], ["2.3", "Class 2.3", "Validation with Zod, global error handling, async errors", "week-2/2.3-errors"], ["2.4", "Class 2.4", "REST design: pagination, filtering, versioning", "week-2/2.4-products-api"], ["3.1", "Class 3.1", "Authentication: password hashing, sessions vs JWT", "week-3/3.1-auth"], ["3.2", "Class 3.2", "Cookies, CORS, CSRF and the OWASP Top 10", "week-3/3.2-security"], ["3.3", "Class 3.3", "MongoDB: data modelling, embedding vs referencing, aggregation", "week-3/3.3-blog-api"], ["3.4", "Class 3.4", "Postgres and SQL: joins, grouping, constraints", "week-3/3.4-sql"], ["4.1", "Class 4.1", "TypeScript in depth: generics, utility types, narrowing", "week-4/4.1-typescript"], ["4.2", "Class 4.2", "Prisma ORM, migrations, and the N+1 problem", "week-4/4.2-prisma"], ["4.3", "Class 4.3", "Transactions, isolation levels and locking", "week-4/4.3-double-spend"], ["4.4", "Class 4.4", "Testing: Vitest, Supertest, test databases", "week-4/4.4-wallet-tests"], ["w5", "Week 5", "Monorepos, Docker, docker-compose, multi-stage builds", "week-5/monorepo"], ["w6", "Week 6", "WebSockets, pub/sub, scaling sockets across servers", "week-6/chat"], ["w7", "Week 7", "Redis in depth: data types, caching, TTLs, eviction, distributed locks", "week-7/redis"], ["w8", "Week 8", "Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues", "week-8/notifications"], ["w9", "Week 9", "Reliability: idempotency keys, outbox, sagas, exactly-once myths", "week-9/payments"], ["w10", "Week 10", "Proxies, Nginx, load balancing, horizontal scaling, CDNs", "week-10/scaling"], ["w11", "Week 11", "Database scaling: indexes, EXPLAIN, replication, sharding, partitioning", "week-11/db-scaling"], ["w12", "Week 12", "Observability, CI/CD with GitHub Actions, deploying to AWS", "week-12/ship-it"]];
const START = new Date(2026, 10, 30); // Mon 30 Nov 2026

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const isDone = (folder) => fs.existsSync(path.join(ROOT, folder, 'DONE'));

function next() {
  const m = MODULES.find(([, , , folder]) => !isDone(folder));
  if (!m) return console.log('Every module is done. Ship the capstones!');
  const [, code, title, folder] = m;
  console.log(`Next: ${code}: ${title}`);
  console.log(`Folder: ${folder}`);
  console.log(`Brief: ${folder}/README.md`);
  console.log(`Start it with Claude by sending: "${code}"`);
}

function today() {
  const now = new Date();
  const day = Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - START) / 864e5);
  if (day < 0 || day >= 84) return console.log('Outside the 12-week calendar.');
  const week = Math.floor(day / 7) + 1, dow = day % 7;
  const plan = ['Class day 1', 'Class day 2', 'Class day 3', 'Class day 4', 'Debug day', 'Build day', 'Interview day + weekly post'][dow];
  console.log(`Calendar: week ${week}, ${plan}.`);
  next();
}

function changedModule() {
  const files = git('status', '--porcelain').split('\n').filter(Boolean).map((l) => l.slice(3));
  const hit = MODULES.find(([, , , folder]) => files.some((f) => f.startsWith(folder)));
  return { files, tag: hit ? hit[0] : null };
}

function push(message) {
  if (!message) {
    console.error('Usage: npm run push -- "what you did"');
    process.exit(1);
  }
  const { files, tag } = changedModule();
  if (!files.length) return console.log('Nothing to commit. Write some code first!');
  git('add', '-A');
  let keys = [];
  try { keys = require('./tickets').inProgressKeys(); } catch (e) { /* tickets not set up */ }
  const prefix = keys.length ? keys.map((k) => `[${k}]`).join('') : tag ? `[${tag}]` : '';
  const msg = prefix ? `${prefix} ${message}` : message;
  git('commit', '-m', msg);
  console.log(`Committed: ${msg}`);
  try {
    git('push');
    console.log('Pushed to GitHub.');
  } catch (e) {
    console.error('Commit saved locally, but the push failed. Run "git push" and read the error.');
    process.exit(1);
  }
}

function done(id) {
  const m = MODULES.find(([key]) => key === id);
  if (!m) {
    console.error('Usage: npm run done -- 1.1   (or w5 for week 5)');
    process.exit(1);
  }
  fs.writeFileSync(path.join(ROOT, m[3], 'DONE'), `Completed ${new Date().toISOString().slice(0, 10)}\n`);
  console.log(`Marked ${m[1]} done. Now: npm run push -- "finish ${m[1]}"`);
}

const [cmd, ...rest] = process.argv.slice(2);
const cmds = { next, today, push: () => push(rest.join(' ')), done: () => done(rest[0]) };
if (cmds[cmd]) cmds[cmd]();
else console.log('Commands: next, today, push, done');
