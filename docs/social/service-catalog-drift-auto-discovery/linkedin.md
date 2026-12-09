---
title: "Service Catalog Drift: Why Your Catalog Is Lying to You"
post: "/posts/service-catalog-drift-auto-discovery"
channel: linkedin
status: published # planned | draft | published
# published_at: 2026-01-01
---

## LinkedIn

**Hook (first 2 lines, they show before "see more"):**

Production has 43 services. The wiki has 17.

This is not a discipline problem. It is an architecture problem.

**Body:**

Six months after a team launches a microservice platform, the catalog says one thing and production says another.

The gap between "declared" and "real" is often invisible until an incident exposes it.

Manual catalogs ask engineers to maintain a second copy of infrastructure truth.

That truth already exists: in Kubernetes, in GitHub repositories, in OpenTelemetry traces.

When humans are the synchronization mechanism, drift is inevitable.

The naive fix is process enforcement: "update the wiki when you deploy."

This works for a sprint or two. Then:
→ deadlines arrive
→ engineers context-switch
→ new joiners aren't briefed
→ migrations lose entries

Every manual step is a potential desync.

The deeper fix is architectural: stop asking humans to copy truth that can be read directly.

When a new repository appears in GitHub, detect it automatically.
When a new workload runs in Kubernetes, index it.
When OpenTelemetry traces show an undeclared dependency, surface it as drift.

This is the principle behind Cartogra, an early, open-source service registry that I'm building in public:

→ Finds services in GitHub and Kubernetes, or takes them from its API
→ Reports drift between declared and observed dependencies
→ Keeps the full history of each service, so you can see what it looked like at any point in the past

The goal is a catalog that engineers trust because it earns that trust continuously, not one that asks engineers to maintain it.

**Question for comments:**

If you manage platform infrastructure or are building internal developer tooling, I'd be curious: what does your service catalog look like, and where does it break down?

**First comment:**

https://blog.allanweber.dev/posts/service-catalog-drift-auto-discovery

→ Building Cartogra openly: github.com/allanweber/cartogra

#PlatformEngineering #Kubernetes #OpenTelemetry #DeveloperExperience

**Image:** `linkedin.png` (1200x1500, 4:5). It shows the "declared vs observed" drift table.

**Best time to post:** Tuesday to Thursday, 7:30–8:30 or 12:00–13:00, in the time zone of most of the audience. Do not edit the post after you publish it. Reply to each comment in the first 1–2 hours.
