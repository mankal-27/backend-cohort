# backend-cohort

My 12-week Node.js backend cohort: one folder per class, code pushed every day.

- Weeks 1–4: foundations (async, event loop, HTTP, Express, auth, SQL, TypeScript, testing)
- Weeks 5–12: advanced backend and system design (Docker, WebSockets, Redis, queues, reliability, scaling, observability)

## Daily routine

```bash
npm run next                    # which assignment is next, and its folder
# ...write code in that folder...
npm test                        # run the checks
npm run push -- "retry with backoff"   # commit + push, tagged with the class
npm run done -- 1.1             # when every "Done when" box is ticked
```

## Requirements

Node.js 24 (see `.nvmrc`) and Git. Each folder's README holds the brief, the "Done when" checklist and the interview questions.

## Modules

| Class | Topic | Folder |
| --- | --- | --- |
| Class 1.1 | Async JavaScript: call stack, callbacks, promises, async/await | [`week-1/1.1-async`](week-1/1.1-async/README.md) |
| Class 1.2 | The event loop, microtasks and the libuv thread pool | [`week-1/1.2-event-loop`](week-1/1.2-event-loop/README.md) |
| Class 1.3 | The Node runtime: CommonJS vs ESM, V8, garbage collection, memory | [`week-1/1.3-runtime`](week-1/1.3-runtime/README.md) |
| Class 1.4 | Streams, buffers and backpressure | [`week-1/1.4-streams`](week-1/1.4-streams/README.md) |
| Class 2.1 | HTTP in depth: methods, status codes, headers, keep-alive | [`week-2/2.1-raw-http`](week-2/2.1-raw-http/README.md) |
| Class 2.2 | Express: routing, the middleware chain, the request lifecycle | [`week-2/2.2-mini-express`](week-2/2.2-mini-express/README.md) |
| Class 2.3 | Validation with Zod, global error handling, async errors | [`week-2/2.3-errors`](week-2/2.3-errors/README.md) |
| Class 2.4 | REST design: pagination, filtering, versioning | [`week-2/2.4-products-api`](week-2/2.4-products-api/README.md) |
| Class 3.1 | Authentication: password hashing, sessions vs JWT | [`week-3/3.1-auth`](week-3/3.1-auth/README.md) |
| Class 3.2 | Cookies, CORS, CSRF and the OWASP Top 10 | [`week-3/3.2-security`](week-3/3.2-security/README.md) |
| Class 3.3 | MongoDB: data modelling, embedding vs referencing, aggregation | [`week-3/3.3-blog-api`](week-3/3.3-blog-api/README.md) |
| Class 3.4 | Postgres and SQL: joins, grouping, constraints | [`week-3/3.4-sql`](week-3/3.4-sql/README.md) |
| Class 4.1 | TypeScript in depth: generics, utility types, narrowing | [`week-4/4.1-typescript`](week-4/4.1-typescript/README.md) |
| Class 4.2 | Prisma ORM, migrations, and the N+1 problem | [`week-4/4.2-prisma`](week-4/4.2-prisma/README.md) |
| Class 4.3 | Transactions, isolation levels and locking | [`week-4/4.3-double-spend`](week-4/4.3-double-spend/README.md) |
| Class 4.4 | Testing: Vitest, Supertest, test databases | [`week-4/4.4-wallet-tests`](week-4/4.4-wallet-tests/README.md) |
| Week 5 | Monorepos, Docker, docker-compose, multi-stage builds | [`week-5/monorepo`](week-5/monorepo/README.md) |
| Week 6 | WebSockets, pub/sub, scaling sockets across servers | [`week-6/chat`](week-6/chat/README.md) |
| Week 7 | Redis in depth: data types, caching, TTLs, eviction, distributed locks | [`week-7/redis`](week-7/redis/README.md) |
| Week 8 | Message queues: BullMQ, RabbitMQ, Kafka, retries, dead-letter queues | [`week-8/notifications`](week-8/notifications/README.md) |
| Week 9 | Reliability: idempotency keys, outbox, sagas, exactly-once myths | [`week-9/payments`](week-9/payments/README.md) |
| Week 10 | Proxies, Nginx, load balancing, horizontal scaling, CDNs | [`week-10/scaling`](week-10/scaling/README.md) |
| Week 11 | Database scaling: indexes, EXPLAIN, replication, sharding, partitioning | [`week-11/db-scaling`](week-11/db-scaling/README.md) |
| Week 12 | Observability, CI/CD with GitHub Actions, deploying to AWS | [`week-12/ship-it`](week-12/ship-it/README.md) |
