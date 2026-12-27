---
projectSlug: "network-topology-diagnostics"
subtitle: "Template work-in-progress dossier for structuring enterprise networking lab diagnostics without disclosing any employer or confidential details."
statusNote: "Template work in progress — lab/personal scope only. Never include confidential employer topologies or configs."
role: "[TEMPLATE] Replace with your role"
timeframe: "[TEMPLATE] Replace with actual timeframe"
readingScope: "Routing, DNS, Verification"
keyTakeaway: "Structured diagnostic checklists turn ad-hoc packet chasing into repeatable hypothesis testing."
constraints:
  - label: "Non-confidential lab data only"
    detail: "All topologies, IP schemes, and logs must come strictly from synthetic lab setups."
    kind: "security"
  - label: "Read-only diagnostics"
    detail: "Checks inspect state without mutating running lab devices."
    kind: "operational"
alternatives:
  - approach: "Ad-hoc manual CLI troubleshooting"
    strengths: "Immediate flexibility during unfamiliar incidents."
    weaknesses: "Hard to compare state before and after changes; easy to skip subtle checks."
    verdict: "rejected"
  - approach: "Declarative topology spec + automated state checks"
    strengths: "Repeatable verification loop across reachability, routing, and DNS layers."
    weaknesses: "Initial modeling effort required for each lab scenario."
    verdict: "selected"
decisions:
  - decision: "Verify layer-by-layer from link to application"
    rationale: "Prevents blaming higher-level services for underlying routing or DNS failures."
    tradeoff: "Slightly longer initial diagnostic run compared to jumping straight to app logs."
timeline:
  - phase: "01 · Lab Setup"
    period: "In Progress"
    summary: "[TEMPLATE] Define synthetic topology scenarios and expected reachability matrix."
  - phase: "02 · Check Runner"
    period: "Planned"
    summary: "[TEMPLATE] Implement read-only validation scripts and structured Markdown reports."
isTemplatePlaceholder: true
---

> **Template Notice:** Structural placeholder for an **In Progress** Enterprise Networking entry. Keep all real content strictly synthetic/personal — never reveal confidential employer or Cisco topologies, internal tools, or customer data.

## 1. Problem Statement

When troubleshooting multi-hop lab networks, checks often happen out of order: someone inspects application behavior before verifying DNS resolution, route advertisements, or ACL hits.

## 2. Context and Motivation

Systematic layer-by-layer verification shortens debugging cycles and makes findings easier to hand off to peers with evidence rather than guesses.

## 3. Architecture and System Design

Model expected topology state in YAML, execute read-only checks against synthetic lab setups, and emit structured diff reports highlighting failed assertions.

```mermaid
flowchart TB
  L1["1. Interface & Link State"] --> L2["2. IP Addressing & ARP / Neighbor"]
  L2 --> L3["3. Routing Table & Next Hop"]
  L3 --> L4["4. Policy / ACL / Firewall"]
  L4 --> L7["5. DNS & Service Response"]
```

## 4. Technology Stack

| Layer | Technology | Role |
|---|---|---|
| Automation | Python | Read-only state verification and structured reporting |
| Labs | BGP / OSPF Labs | Synthetic non-confidential test topologies |
| Inspection | Packet Analysis | Validating behavior when control-plane state looks healthy |
| Modeling | YAML Topology Specs | Declaring expected neighbors, routes, and assertions |

## 5. Implementation

`[TEMPLATE]` Document your actual lab tools, topology definition schema, and sanitized sample output once ready.

## 6. Engineering Challenges

- `[TEMPLATE]` Capture subtle lab mismatches (e.g., asymmetric routing, stale DNS caches, or timing issues) and how you isolated them.

## 7. Key Decisions and Trade-offs

Prioritize human-readable failure reports over opaque pass/fail exit codes, and keep all checks strictly read-only.

## 8. Results and Learnings

- **Status:** Work in Progress — core topology checklist drafted; automation runner pending.

## 9. Future Improvements

Expand sanitized scenario coverage and document how packet-level observations differed from initial assumptions once lab runs are complete.
