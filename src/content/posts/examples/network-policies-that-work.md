---
title: "Kubernetes Network Policies That Actually Work"
description: "A practical guide to Kubernetes network policies: default deny, allow rules per app, and how to test them."
pubDatetime: 2026-11-28
lang: en
featured: false
tags: ["kubernetes", "security"]
draft: false
---

By default, every pod in a Kubernetes cluster can talk to every other pod. A network policy is a firewall rule for pods.

> This is an example post. Delete it or set `draft: true` before launch.

## Step 1: Deny all incoming traffic

```yaml title="default-deny.yaml"
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
  namespace: shop
spec:
  podSelector: {}
  policyTypes:
    - Ingress
```

## Step 2: Allow only what you need

```yaml title="allow-api.yaml"
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-frontend-to-api
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: api
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - port: 8080
```

## Step 3: Test it

```bash
kubectl run test --rm -it --image=busybox -n shop -- wget -qO- api:8080
```
