---
title: "Architecture Decision Records: Document the Decisions"
post: "/posts/architecture-decision-records-adr"
channel: x
status: published # planned | draft | published
# published_at: 2026-01-01
---

## X thread

**1/ (hook):**

"Why did we choose X over Y?"

If that question has no written answer in your codebase, the decision will be relitigated — usually at the worst possible time.

Architecture Decision Records fix this with one short file per decision.

**2/:**

An ADR captures one decision: the context, the options, what was chosen, and the consequences.

Not a design doc. Not a wiki page. A single record, per decision, checked into version control alongside the code it governs.

**3/:**

ADR-0001 for Cartogra: why PostgreSQL over Neo4j for graph queries.

Short answer: recursive CTEs handle the traversal depth we need, and adding a second DB engine at MVP adds ops cost that isn't justified yet.

**4/:**

Writing ADRs _while building_ forces you to make the decision explicitly instead of drifting into an approach by default.

If you cannot explain the decision in four sections (Context, Decision, Consequences, Alternatives), you have not decided. You have guessed.

**Last (link):**

All 30+ Cartogra ADRs are public in the repo.

PostgreSQL over graph DB · SCM provider SPI · Spring Data JDBC over JPA · LGTM observability stack.

Building in public means the decisions, not just the code.

https://blog.allanweber.dev/posts/architecture-decision-records-adr
