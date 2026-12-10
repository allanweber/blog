---
title: "Architecture Decision Records: Document the Decisions"
post: "/posts/architecture-decision-records-adr"
channel: instagram
status: published # planned | draft | published
# published_at: 2026-01-01
---

## Instagram carousel

### Slide 1 (hook)

Title: The decision you didn't document will haunt you.

Text: 6 months later, no one knows why.

Visual: Bold text, dark background.

### Slide 2 (what an ADR is)

Title: Architecture Decision Record

Text: Context: why this decision was necessary. Decision: what was chosen. Options: what was considered. Consequences: what follows.

Visual: Simple four-section card layout.

### Slide 3 (real example: ADR-0001)

Title: ADR-0001: PostgreSQL over Neo4j

Text: We need graph traversal. Neo4j is the obvious tool. We chose recursive CTEs in Postgres instead. Here's why.

```markdown
One DB.
One backup strategy.
Recursive CTEs, depth limit 10.
Postgres already in every service.
```

Visual: Code-style block showing the key decision line.

### Slide 4 (the rejected options)

Title: The options ADR-0001 rejected

Text: Each rejected option has a reason in the record.

```yaml
Neo4j: second DB, licensing
Neptune: cloud lock-in, MVP cost
Apache AGE: immature ecosystem
```

Visual: Code block with one line for each option.

### Slide 5 (the BIP angle)

Title: If you cannot explain it in four sections, you guessed.

Text: Building in public means documenting the decisions, not just the code.

Visual: Big title, short text.

### Slide 6 (CTA)

Title: All Cartogra ADRs are public.

Text: Follow @allanweber and @allancassiano for more build-in-public posts.

Visual: The script adds the post URL at the bottom.

**Caption:**

The decision you didn't document will haunt you.

"Why did we choose X over Y?" is one of the most common engineering questions — and one of the least likely to have a written answer.

Architecture Decision Records solve this. Each ADR captures one decision: the context that made it necessary, the options considered, the choice made, and the consequences that follow. Short, structured, version-controlled. No elaborate diagrams, no lengthy justifications.

ADR-0001 in Cartogra explains why we use PostgreSQL with recursive CTEs for graph queries instead of a dedicated graph database like Neo4j. The answer fits in a few paragraphs: one database, operational simplicity at MVP scale, recursive CTEs handle our traversal depths, and every other service already uses PostgreSQL.

Building in public means making those decisions visible — not just the code, but the reasoning that produced it. ADRs are the artifact that makes that possible.

All 30+ Cartogra ADRs are in the repo.

#softwaredevelopment #architecture #adr #buildinpublic #engineeringculture
