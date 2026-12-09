---
title: "Service Catalog Drift: Why Your Catalog Is Lying to You"
post: "/posts/service-catalog-drift-auto-discovery"
channel: x
status: published # planned | draft | published
# published_at: 2026-01-01
---

## X thread

**1/ (hook):**

Production has 43 services. The wiki has 17.

The catalog was accurate on day one. Nobody knows when it happened.

This is not a people problem. And you can measure your own gap with one kubectl script 🧵

**2/:**

Manual catalogs drift because they ask humans to maintain a copy of truth that already exists in your infrastructure.

Kubernetes knows what's running. GitHub knows what exists. OpenTelemetry knows who's talking to whom.

Your wiki is a hand-copy of all three.

**3/:**

The cost of drift isn't just stale docs.

It's incident responders checking whether a service still exists mid-outage. It's engineers onboarding to a map of a city that no longer resembles the actual city. It's blast-radius analysis that's wrong because services are missing.

**4/:**

The naive fix: "update the wiki when you deploy."

Works for ~2 sprints. Then a deadline hits. Then someone new joins and doesn't know about the wiki. Then Confluence migration drops half the entries.

Process doesn't fix an architecture problem.

**5/:**

The real fix: derive the catalog from sources of truth, don't copy from them.

Detect new repos with a GitHub scan. Detect new workloads from the Kubernetes API. Detect undeclared dependencies from OpenTelemetry traces.

The catalog becomes an index, not a document.

**6/:**

This is what I'm building with Cartogra — an early, open-source, living service registry that reads from real infrastructure signals.

Auto-discovery + temporal history + drift reported as an event you can alert on.

Follow along 👇

**Last (link):**

Full write-up, with a kubectl script to measure your own drift:

https://blog.allanweber.dev/posts/service-catalog-drift-auto-discovery

Cartogra repo: https://github.com/allanweber/cartogra

Run the script on your cluster. How many services does your catalog miss?

#PlatformEngineering #Kubernetes
