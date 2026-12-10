# Week 6: WebSockets, pub/sub, scaling sockets across servers

**Week 6** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Explain the WebSocket handshake and frames
- Build real-time features with ws or Socket.IO
- Authenticate socket connections
- Scale sockets across instances with Redis pub/sub

## The assignment

Real-time chat that works across 2 server instances via Redis pub/sub.

## What to build

1. ws or Socket.IO server with rooms
2. Authenticate on upgrade with your JWT
3. Heartbeats that drop dead connections
4. Persist messages in Postgres and send recent history on join
5. Run two instances on different ports sharing Redis pub/sub
6. A test client script: user on instance A messages user on instance B

## Done when

- [ ] Messages cross instances
- [ ] Unauthenticated connections are refused
- [ ] Killing a client is detected within 30 seconds

## Stretch goals

- Typing indicators and read receipts

## Interview check

Answer in your own words before moving on.

1. How does the WebSocket handshake work?

   > _Your answer:_

2. How do you scale WebSockets horizontally?

   > _Your answer:_

3. What delivery guarantees does Redis pub/sub give?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
