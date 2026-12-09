---
title: "Service Catalog Drift: Why Your Catalog Is Lying to You"
post: "/posts/service-catalog-drift-auto-discovery"
channel: instagram
status: published # planned | draft | published
# published_at: 2026-01-01
---

## Instagram carousel

### Slide 1 (hook)

Title: Your service catalog is lying to you.

Text: And it's not your team's fault.

Visual: Bold white text on dark background.

### Slide 2 (the problem)

Title: Wiki says: 17 services. Production says: 43.

Text: This gap opens silently. No alerts. No warnings.

Visual: Split image — tidy wiki on left, chaotic prod cluster on right.

### Slide 3 (root cause)

Title: Manual = drift

Text: Every catalog that requires humans to remember to update it will drift. It's architecture, not discipline.

Visual: Chain with one broken link.

### Slide 4 (the cost)

Title: The cost

Text: Incident responders trusting wrong data. New engineers onboarding to a stale map. Blast-radius analysis missing services. False alerts from ghost dependencies.

Visual: Four bullet points, icon per item: 🚨 incident responders, 🗺️ new engineers, 💥 blast radius, 🔴 false alerts.

### Slide 5 (the fix)

Title: Derive from sources of truth. Don't copy from them.

Text: Auto-detect from GitHub, Kubernetes, OpenTelemetry. Surface drift as an observable event.

Visual: Diagram — GitHub + K8s + OTel arrows flowing into "Catalog".

### Slide 6 (CTA)

Title: This is what I'm building with Cartogra.

Text: Living service registry. Auto-discovery. Temporal history. Drift detection. Follow @allanweber for updates.

Visual: Cartogra project screenshot or logo. 👇 after the CTA.

**Caption:**

Your service catalog was accurate on day one. Six months later, production had doubled and the wiki was frozen in time.

This is not a people problem — it's an architecture problem. Manual catalogs ask humans to maintain a hand-copy of truth that already exists in your infrastructure. Kubernetes knows what's running. GitHub knows what's deployed. OTel traces know who's talking to whom.

The fix isn't a better runbook for updating the wiki. The fix is a system that reads directly from those sources of truth and surfaces any deviation from declared intent as a detectable event.

That's the core idea behind Cartogra: a living service registry that auto-discovers services from SCM and Kubernetes, tracks every change as immutable history, and flags drift between declared and observed dependencies.

Currently building in public. Follow along for architecture decisions, code walkthroughs, and the reasoning behind the design.

#platformengineering #microservices #devops #buildinpublic #softwarearchitecture
