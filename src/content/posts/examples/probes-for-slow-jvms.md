---
title: "Probes for Slow-Starting JVMs"
description: "How to set startup, readiness and liveness probes so Kubernetes does not restart a Spring Boot app during startup."
pubDatetime: 2026-08-14
tags: ["java", "kubernetes"]
---

> This is an example post. Delete the `src/content/posts/examples/` folder before launch.

A liveness probe that starts too early kills a pod that is still starting.

## The problem

Spring Boot apps can need 30 seconds or more to start in a small container.

```yaml
startupProbe:
  httpGet:
    path: /actuator/health/liveness
    port: 8080
  failureThreshold: 30
  periodSeconds: 2
```

## What to do

Measure first. Then change one setting at a time, and keep the change only when the numbers improve.
