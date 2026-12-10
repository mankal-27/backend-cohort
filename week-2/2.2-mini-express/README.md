# Class 2.2: Express: routing, the middleware chain, the request lifecycle

**Week 2** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Explain how Express dispatches a request through its stack
- Write middleware that ends, passes on or fails a request
- Mount routers and order middleware correctly
- Rebuild the core of Express yourself

## The assignment

Write your own mini-Express, then run the Notes API on it.

## What to build

1. app.use(path?, fn) and app.get/post/put/delete(path, ...handlers)
2. Path parameters such as /notes/:id into req.params
3. next() and next(err), with errors routed to four-argument handlers
4. A json() body-parser middleware
5. res.status(code).json(obj) chaining
6. Port the 2.1 Notes API to it and rerun your curl tests

## Done when

- [ ] Middleware runs in registration order
- [ ] A thrown or next(err) error reaches the error handler
- [ ] The Notes API passes the same tests as in 2.1

## Stretch goals

- Router mounting: app.use('/api', router)

## Interview check

Answer in your own words before moving on.

1. How does Express know a function is an error handler?

   > _Your answer:_

2. What happens when middleware neither responds nor calls next?

   > _Your answer:_

3. Why does middleware order matter? Give an example bug.

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
