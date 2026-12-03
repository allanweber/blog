---
title: "Service Catalog Drift: Why Your Catalog Is Lying to You"
description: "Service catalog drift starts when people update the catalog by hand. Learn why manual catalogs go stale and how auto-discovery and history keep them accurate."
pubDatetime: 2026-12-01
lang: en
tags: ["platform-engineering", "microservices", "kubernetes"]
featured: true
---

Service catalog drift happens because people update the catalog by hand. The fix is to build the catalog from Kubernetes, GitHub, and OpenTelemetry. Those systems already know what runs. Then keep a history of every change.

Six months after your team launches a microservice platform, the wiki page titled "Our Services" has 17 entries. Your production environment has 43 services. Nobody knows when the gap opened. Nobody will admit they stopped updating it.

This is not a discipline problem. It is an architecture problem.

## Why does a service catalog drift?

A service catalog drifts because the system changes faster than people update the catalog. Sooner or later, someone forgets.

A service catalog is a claim about a system. New services deploy, old ones get decommissioned, teams reorganize, repositories get renamed. Each change is a chance for the catalog to fall behind.

### Why a manual update process fails

The naive fix is process. A runbook entry: "When you deploy a new service, update the wiki." It works for about two sprints. Then an engineer is under deadline pressure. Then a new engineer joins the team and does not know about the wiki. Then the wiki moves to Confluence and the migration skips half the entries.

### The root cause: manual = drift

The real problem is that you ask people to keep a second copy of facts that your infrastructure already has. The truth is in Kubernetes. It is in GitHub. It is in your OpenTelemetry traces. Your catalog is a hand-copied version of that truth, and hand-copied things drift.

## The cost of a stale service catalog

A stale catalog is worse than no catalog. With no catalog, engineers know they are flying blind and adapt. With a stale catalog, engineers make decisions based on wrong information, and they trust the catalog because it looks official.

Drift means:

- Incident responders lose time in an outage, because they must check if a service still exists.
- New engineers onboard to a map of a city that no longer resembles the actual city.
- Blast radius analysis is wrong because the graph does not contain every service.
- Alerts fire for dependency edges that no longer exist, because the catalog still lists them as current.

## How to measure drift in your own catalog

You can measure the gap in a few minutes. Export the service names from your catalog to `catalog.txt`, one name on each line. Then compare them with the workloads in your Kubernetes cluster:

```bash
# Services that run in the cluster
kubectl get deployments --all-namespaces \
  -o custom-columns=NAME:.metadata.name --no-headers | sort -u > running.txt

# Services in the catalog
sort -u catalog.txt > declared.txt

# Services in the cluster, but not in the catalog
comm -23 running.txt declared.txt

# Services in the catalog, but not in the cluster
comm -13 running.txt declared.txt
```

Each line of output is drift. The first list shows services that nobody added. The second list shows services that nobody removed.

## How auto-discovery keeps the catalog accurate

The fix is to derive the catalog from the sources of truth instead of copying from them.

| Source of truth      | Signal                                                           | What your system does   |
| -------------------- | ---------------------------------------------------------------- | ----------------------- |
| GitHub               | A team pushes a new repository.                                  | Adds it to the catalog. |
| Kubernetes           | A new workload appears.                                          | Adds it to the catalog. |
| OpenTelemetry traces | A service calls another service that has no declared dependency. | Flags it.               |

The catalog stops being a document that humans maintain. It becomes an index over real infrastructure signals. It updates itself when those signals change.

### Example: how Cartogra builds the registry

[Cartogra](https://github.com/allanweber/cartogra), an open-source service registry that I build, starts from this idea. The project is early: discovery, ownership, the dependency graph, and drift detection work today. Cartogra adds a service to the registry in one of two ways:

- It detects the service with a scan of your source control, such as GitHub, or a watch on the Kubernetes API.
- A team declares the service through the registry API.

![The Cartogra connections page. GitHub is connected and synced 21 services. One Kubernetes cluster, "production", is active. OpenTelemetry, GitLab, and Datadog are marked "Coming soon".](../../assets/images/service-catalog-drift/cartogra-connections.png)

![The Cartogra service catalog with 21 services. Each card shows the team, the tier, the tech stack, the health, and the source. Services with no owner show an "orphan" label.](../../assets/images/service-catalog-drift/cartogra-catalog.png)

There is no wiki. There is no spreadsheet. The registry is the live state. When the dependencies that Cartogra observes differ from the dependencies a team declared, Cartogra reports drift.

![A drift event in the Cartogra timeline: "Drift detected" for the dependency from loyalty-service to fx-service.](../../assets/images/service-catalog-drift/cartogra-drift.png)

## Temporal history: what the catalog looked like in the past

Auto-discovery solves the present. Temporal history solves the past.

Knowing that a service exists today is useful. Incident retrospectives ask harder questions. Did the service exist six months ago? Was it renamed? Did its team ownership move? Did it once depend on an auth service that is now decommissioned?

Cartogra writes every change to a service as a new row in an append-only history table. Each row holds a full snapshot of the service, who made the change, and when. With this history, you can:

- Get the state of a service at any point in time with `GET /services/{id}/history?at=<timestamp>`.
- See each ownership change, who made it, and when, for an audit.

<!-- [NEEDS FACT: point-in-time query for the full dependency graph and the list of all services at a past date. The topology service has no such query yet. Add the claims again when it ships.] -->

## Summary: how to make a service catalog trustworthy

If your service catalog needs a person to remember to update it, it will drift. The only questions are when and by how much. The fix is not a better process for updating the wiki. The fix is a system that does not need the update. It reads from the sources of truth your infrastructure already produces.

1. Start with auto-discovery.
2. Add temporal history.
3. Report drift as an event that you can alert on.

That is the sequence that makes a catalog trustworthy.

To see this approach in practice, visit [cartogra.dev](https://cartogra.dev) or read the code on [GitHub](https://github.com/allanweber/cartogra).
