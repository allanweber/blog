---
title: "CKA in Eight Weeks"
description: "A study plan for the Certified Kubernetes Administrator exam, for engineers with a full-time job."
pubDatetime: 2026-09-30
tags: ["kubernetes", "career"]
---

> This is an example post. Delete the `src/content/posts/examples/` folder before launch.

The CKA exam is practical: you fix real clusters in a terminal, with a time limit.

## The problem

Speed with kubectl matters as much as knowledge.

```bash
alias k=kubectl
export do="--dry-run=client -o yaml"
k create deploy web --image=nginx $do > web.yaml
```

## What to do

Measure first. Then change one setting at a time, and keep the change only when the numbers improve.
