---
title: "Architecture Decision Records: Document the Decisions"
post: "/posts/architecture-decision-records-adr"
channel: linkedin
status: published # planned | draft | published
# published_at: 2026-01-01
---

## LinkedIn

**Hook (first 2 lines, they show before "see more"):**

"Why do we use PostgreSQL for graph queries, not Neo4j?"

Six months from now, nobody on the team will remember. Unless you write it down.

**Body:**

That is the job of an Architecture Decision Record (ADR).

One short file for each decision: the context, the alternatives, the choice, and the consequences.

Short enough to write in 20 minutes. Long enough to survive team turnover and org changes.

Two real ADRs from Cartogra:

→ ADR-0001: PostgreSQL with recursive CTEs, not a graph database.

Every other service in the system already uses PostgreSQL. A second database engine adds significant ops overhead. Recursive CTEs handle our traversal depths at MVP scale.

→ ADR-0003: gRPC for internal calls. We superseded it.

At MVP scale, the operational simplicity of REST outweighs the type safety and binary efficiency of Protobuf. If load testing shows that REST is a real bottleneck, gRPC is the upgrade path. That decision will be its own ADR.

Made public, ADRs show more than code on GitHub. They show the reasoning that other engineers can learn from.

If you are building a platform or a service-oriented system, ADRs are the lowest-effort, highest-return documentation practice I know of.

You are making these decisions anyway. Writing them down pays off for years.

**Question for comments:**

Where does the "why" behind your architecture live today: ADRs, a wiki, Slack, or one person's head?

**First comment:**

https://blog.allanweber.dev/posts/architecture-decision-records-adr

→ Cartogra ADRs: github.com/allanweber/cartogra/tree/main/docs/adr

#softwarearchitecture #buildinpublic #java

**Image:** `linkedin.png` (1200x1500, 4:5). It shows the hook question, the four ADR parts, the ADR-0001 fields (status, context, decision, rejected options, revisit point), and the ADR index with ADR-0001 accepted and ADR-0003 superseded.
