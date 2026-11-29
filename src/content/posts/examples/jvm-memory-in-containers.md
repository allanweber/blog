---
title: "JVM Memory in Containers"
description: "Why a Java pod gets OOM-killed below its heap limit, and how to size heap, metaspace and native memory."
pubDatetime: 2026-11-20
tags: ["java", "kubernetes"]
---

> This is an example post. Delete the `src/content/posts/examples/` folder before launch.

A container limit counts all memory of the process, not only the heap.

## The problem

The JVM uses memory outside the heap: metaspace, thread stacks, code cache and direct buffers.

```bash
java -XX:MaxRAMPercentage=70 -XX:+ExitOnOutOfMemoryError -jar app.jar
```

## What to do

Measure first. Then change one setting at a time, and keep the change only when the numbers improve.
