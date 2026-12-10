---
title: "Architecture Decision Records: Document the Decisions"
description: "Architecture decision records (ADRs) keep the reason behind your code. See the ADR format and two real ADRs from Cartogra: PostgreSQL and REST."
pubDatetime: 2026-12-09
lang: en
tags: ["architecture", "postgresql", "build-in-public"]
featured: false
draft: false
---

Architecture decision records (ADRs) keep the reason for a decision next to the code. An ADR is a short Markdown file in the repository with four parts: context, alternatives, decision, and consequences. Below are two real ADRs from Cartogra: PostgreSQL instead of a graph database, and REST instead of gRPC.

## Why the decision behind the code gets lost

Code shows what the system does. It does not show why. You can grep for a function, trace a call stack, or read a test. The decision behind that code stays invisible: the constraint that ruled out three alternatives, the incident that forced the approach, the trade-off that still applies.

Six months later, a new engineer asks: "Why do we use PostgreSQL for graph queries and not Neo4j?" The code does not have the answer. The answer is in the memory of the person who made the decision, in an old Slack thread, or nowhere. That person can leave the company. The free Slack plan hides old messages.

An ADR records the answer at the time the team makes the decision.

## What is an architecture decision record (ADR)?

An ADR is a short document that records one architectural decision. It has four parts:

- **Context:** the problem that made the decision necessary.
- **Alternatives:** the options that the team examined, and why the team rejected each one.
- **Decision:** the option that the team chose.
- **Consequences:** the positive, negative, and neutral results of the choice.

### The ADR format: one decision, one record

This is the start of a real ADR from Cartogra, shortened:

```markdown
# ADR-0001 — PostgreSQL over a dedicated graph database

**Date:** 2026-04-30
**Status:** Accepted

## Context

Cartogra's Topology service must store and query a directed dependency graph...

## Decision

Use PostgreSQL with recursive CTEs for all dependency graph storage and traversal...

## Consequences

Deeply recursive traversals (depth > 20) on graphs with millions of edges will be slower...
```

Each section has a few lines or a short table. There are no diagrams and no long justification.

The format is not the important part. The habit is. A verbal agreement disappears when people leave the team. An ADR stays in the repository after team changes and reorganizations.

## Why did Cartogra choose PostgreSQL over a graph database?

[ADR-0001](https://github.com/allanweber/cartogra/blob/main/docs/adr/0001-postgresql-over-graph-database.md) chose PostgreSQL with recursive CTEs (common table expressions), because all other Cartogra services already use PostgreSQL. A second database engine adds a second backup strategy, more failure modes, and more to learn for a small team.

[Cartogra](/posts/service-catalog-drift-auto-discovery) must traverse multi-hop dependency graphs for blast radius analysis, cycle detection, and ancestor queries. A graph database like Neo4j is the usual tool for this work. ADR-0001 records why Cartogra does not use one.

### The reasons for recursive CTEs in PostgreSQL

ADR-0001 gives these reasons:

- Cartogra is already multi-tenant on PostgreSQL, with tenant filters, row-level security, and Flyway migrations.
- A second database engine adds operations work, new failure modes, and one more technology to learn.
- PostgreSQL [recursive CTEs](https://www.postgresql.org/docs/current/queries-with.html) (`WITH RECURSIVE`) express each graph traversal that Cartogra needs in a single SQL query. ADR-0001 expects predictable performance at tens of thousands of services and millions of edges.
- Cartogra queries stop at 10 hops by default. This limit is a Cartogra rule, not a PostgreSQL default.

### The alternatives that ADR-0001 rejected

ADR-0001 records the options that we considered and the reason we rejected each one:

| Option                            | Reason rejected                                                                           |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| Neo4j (self-hosted)               | Second persistence system, JVM resource contention, licensing complexity for open-source  |
| Amazon Neptune                    | Cloud-provider lock-in, unavailable in local Docker Compose, cost at MVP stage            |
| Apache AGE (PostgreSQL extension) | Immature ecosystem, limited Kubernetes operator support, adds binary extension dependency |

### The blast radius query in SQL

The ADR also shows the query, in an addendum from 2026-05-11. This recursive CTE finds all services that a service depends on, directly or through other services:

```sql
WITH RECURSIVE blast_radius AS (
    SELECT target_id AS service_id, 1 AS depth
    FROM   dependencies
    WHERE  source_id  = :serviceId
      AND  tenant_id  = :tenantId
      AND  deleted_at IS NULL
    UNION ALL
    SELECT d.target_id, br.depth + 1
    FROM   dependencies d
    JOIN   blast_radius  br ON br.service_id = d.source_id
    WHERE  d.tenant_id  = :tenantId
      AND  d.deleted_at IS NULL
      AND  br.depth     < 10
)
SELECT DISTINCT service_id FROM blast_radius;
```

The `depth` column stops the traversal at 10 hops. The `tenant_id` filter keeps each tenant in its own graph. The addendum also requires an index on both join columns, `dependencies(source_id)` and `dependencies(target_id)`.

### The trade-off: one database at MVP scale

At MVP (minimum viable product) scale, ADR-0001 puts simple operations before graph performance. Cartogra has one database, one backup strategy, and one set of connection pool settings.

The cost is speed on deep traversals. Past a depth of 20, on millions of edges, a native graph engine is faster. PostgreSQL also has no built-in graph algorithms, such as PageRank.

ADR-0001 also sets a point to examine the decision again, at 100,000 edges or more. That review will be its own ADR.

## Why did Cartogra choose REST over gRPC for internal calls?

Cartogra uses HTTP REST for internal calls, because REST adds no build steps and OpenTelemetry (OTel) auto-instrumentation traces it. The gateway routes calls with Spring Cloud Gateway, and the services call each other with Spring's `RestClient`.

ADR-0003 proposed gRPC. The team examined it and moved it to a later phase. At MVP scale, the simple operation of REST is worth more than the type safety and binary efficiency of Protobuf. If load tests show that REST is a bottleneck, gRPC is the next step, in its own ADR.

The [ADR index](https://github.com/allanweber/cartogra/blob/main/docs/adr/README.md) keeps this history. ADR-0003 has the status "Superseded", the date 2026-05-18, and the reason. REST through `RestClient` replaced gRPC, and gRPC moved to Phase 6 research.

## How do you start writing ADRs?

You do not need a tool. Cartogra uses one Markdown file for each decision and one template:

1. Make a `docs/adr/` folder in the repository.
2. Add a template with these sections: Context, Decision, Consequences, and Alternatives Considered.
3. Give each ADR a number and a status: Proposed, Accepted, Deprecated, or Superseded.
4. Review each new ADR in a pull request. When the pull request merges, change the status to Accepted.
5. Add each ADR to an index file, with its status and date.
6. Do not change the decision in an accepted ADR. Write a new ADR and mark the old one as superseded.
7. If you add details to an accepted ADR later, put them in a dated addendum. ADR-0001 has two addenda.

## Why publish ADRs when you build in public?

Public ADRs show how and why the system got its current shape. They also force clarity while you build. If you cannot explain a decision in four sections, you did not make a decision yet. You made a guess.

All Cartogra ADRs: [`docs/adr/` in the Cartogra repository on GitHub](https://github.com/allanweber/cartogra/tree/main/docs/adr)
