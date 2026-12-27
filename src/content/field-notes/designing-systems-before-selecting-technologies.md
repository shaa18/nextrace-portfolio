---
code: "FN-01"
title: "Designing Systems Before Selecting Technologies"
summary: "Why clarifying constraints, failure boundaries, and simpler reversible options prevents premature architectural complexity."
category: "technical-research"
tags:
  - "systems-design"
  - "trade-offs"
  - "architecture"
publishedAt: 2026-12-27
draft: true
featured: false
isTemplatePlaceholder: false
---

> **Draft Notice:** General engineering essay kept in `draft: true` until reviewed and confirmed to reflect your personal voice.

Technology choices often arrive too early in a project. Picking a message broker, vector store, or orchestrator before defining the failure modes and constraints turns tooling into the goal rather than the means.

## Start with the boundary, not the stack

Three short questions usually clarify whether a design is actually needed:

1. **What friction is observable right now?** Ground the problem in real behavior rather than hypothetical scale.
2. **Which invariants cannot fail?** Security boundaries, auditability, state consistency, or operability.
3. **What is the simplest reversible design?** Something straightforward to observe, debug, and replace when real usage demands more.

## Record the revisit trigger

A good technical decision always names when it stops being right. Writing down *"revisit if X exceeds Y"* prevents temporary choices from hardening into unexplained legacy architecture.
