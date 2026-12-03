---
title: "Hello World: Why I Started This Blog"
description: "What this blog is about: Java, Kubernetes, cloud-native architecture, and self-hosting, from real projects such as Cartogra, a living service registry."
pubDatetime: 2026-11-29
lang: en
translationKey: hello-world
featured: false
tags: ["meta"]
---

Welcome. I am Allan, a software engineer with 18 years of experience, mostly with Java.

I write about what I learn when I build real products. Each post comes from a project that I design, build, and ship myself. No post comes from a tutorial that I read once.

## What you will find here

- **Kubernetes**: my path to the CKA and CKS certifications, with practical notes.
- **Java on Kubernetes**: JVM settings, memory, health checks, and startup time.
- **Self-hosting**: Dokploy, Cloudflare tunnels, and the apps that I run myself.
- **Architecture**: platform engineering and cloud-native patterns.

## What I build

Most posts on this blog come from these projects. You can see all of them on [allanweber.dev](https://allanweber.dev).

### Cartogra: a living service registry

[Cartogra](https://github.com/allanweber/cartogra) is my main project. It is a living service catalog and a dependency-intelligence platform for teams that run many services.

A service catalog that people update by hand drifts away from production. Cartogra does not wait for people. It finds services in your source control and in the Kubernetes API. Then it keeps a history of each change.

![The Cartogra dashboard: a health score of 100% for 21 services, the active risks, such as single points of failure and circular dependencies, and the recent activity](../../assets/images/hello-world/cartogra-dashboard.png)

Cartogra has four parts:

| Part         | What it does                                                                              | Status      |
| ------------ | ----------------------------------------------------------------------------------------- | ----------- |
| Registry     | Keeps the services, the teams, and the owners in one source of truth.                     | Works today |
| Topology     | Draws the dependency graph. Finds the blast radius, cycles, and single points of failure. | Works today |
| Contracts    | Finds breaking changes between the API of a producer and its consumers.                   | In progress |
| Intelligence | Answers questions in natural language and finds anti-patterns.                            | Planned     |

The stack is Java 25, Spring Boot 4, PostgreSQL, Apache Kafka, Valkey, OpenTelemetry, and TanStack Start. The code is open source under the Apache 2.0 license. The project is early, so expect breaking changes before version 1.0.

The first post about Cartogra is [Service Catalog Drift: Why Your Catalog Is Lying to You](/posts/service-catalog-drift-auto-discovery). More posts will show the architecture decisions and the code.

### Other projects

| Project                 | What it is                                                                                                                                                        | Links                                                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Progresso IO            | A multi-tenant SaaS for personal trainers and nutrition coaches: training plans, diet plans, client check-ins, and WhatsApp automation. It is live in production. | [Live product](https://progresso.allanweber.dev/) · [Source](https://github.com/allanweber/progresso-io)            |
| The Financial Architect | A portfolio-allocation tool for long-term investors, with TanStack Start and PostgreSQL.                                                                          | [Live app](https://invest.tradefastapp.com/) · [Source](https://github.com/allanweber/investiments-analisys)        |
| Nestling                | An offline-first Android app in Flutter that tracks baby care. Its alarm shows over the lock screen.                                                              | [Landing page](https://allanweber.github.io/baby-reminder/) · [Source](https://github.com/allanweber/baby-reminder) |

## How to follow

Subscribe to the newsletter at the end of this page, or use the [RSS feed](/rss.xml).
