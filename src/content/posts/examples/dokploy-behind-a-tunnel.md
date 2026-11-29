---
title: "Dokploy Behind a Cloudflare Tunnel"
description: "Run public apps on a home server with no open ports, using Dokploy and a Cloudflare tunnel."
pubDatetime: 2026-11-05
tags: ["self-hosting"]
---

> This is an example post. Delete the `src/content/posts/examples/` folder before launch.

A tunnel makes an outbound connection, so the router needs no port forwarding.

## The problem

Each app needs a public name, TLS and a route to the correct container.

```yaml
ingress:
  - hostname: gym.allanweber.dev
    service: http://localhost:3000
  - service: http_status:404
```

## What to do

Measure first. Then change one setting at a time, and keep the change only when the numbers improve.
