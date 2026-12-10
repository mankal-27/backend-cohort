# Class 4.1: TypeScript in depth: generics, utility types, narrowing

**Week 4** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Type an API end to end in strict mode
- Write generic functions and types
- Narrow unions safely
- Derive types from schemas instead of repeating them

## The assignment

Convert your Express API to strict TypeScript.

## What to build

1. tsconfig with strict and noUncheckedIndexedAccess
2. Request types derived from your Zod schemas with z.infer
3. A generic Result<T, E> type for service functions
4. Errors as a discriminated union with an exhaustive handler
5. ESLint rule banning explicit any
6. Solve 10 easy type-challenges

## Done when

- [ ] tsc --noEmit passes with zero errors and no any
- [ ] Adding a new error kind without handling it fails to compile

## Stretch goals

- Solve 3 medium type-challenges

## Interview check

Answer in your own words before moving on.

1. What is the difference between unknown and any?

   > _Your answer:_

2. Name three ways to narrow a type.

   > _Your answer:_

3. When do you choose an interface over a type alias?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
