# Week 12: Observability, CI/CD with GitHub Actions, deploying to AWS

**Week 12** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Instrument logs, metrics and traces
- Define and watch the signals that matter
- Automate test, build and deploy
- Deploy to AWS and roll back

## The assignment

A full pipeline: test, build, deploy, with dashboards.

## What to build

1. Pino logs with request ids
2. /metrics with prom-client: request rate, errors, duration histogram
3. OpenTelemetry traces sent to Jaeger in compose
4. A Grafana dashboard for the golden signals
5. GitHub Actions: lint, test with a Postgres service, build and push the image to GHCR
6. Deploy to AWS on merge to main; write down the rollback steps

## Done when

- [ ] A push to main reaches production without manual steps
- [ ] One slow request can be traced end to end
- [ ] The dashboard shows p95 latency and error rate

## Stretch goals

- An alert when the error rate passes 1% for 5 minutes

## Interview check

Answer in your own words before moving on.

1. What are the four golden signals?

   > _Your answer:_

2. Logs vs metrics vs traces: what is each for?

   > _Your answer:_

3. How would you roll back a bad deploy?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
