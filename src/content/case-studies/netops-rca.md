---
projectSlug: "netops-rca"
subtitle: "Self-contained network incident RCA tool combining deterministic L2/L3/policy checks, Cisco IOS CLI parsing, config-drift diffs, pure-Python BM25 runbook search, optional LLM tool-calling, in-memory dry-run verification, and SQLite approval auditing."
statusNote: "Verified directly from github.com/shaa18/netops-rca and live demo (https://netops-rca.onrender.com/). All topologies use synthetic RFC 1918 / RFC 5737 data — never touches live or confidential infrastructure."
role: "Solo Author / Builder"
timeframe: "Dec 2026"
readingScope: "NetOps, CLI Parsing, BM25, Guardrails, Evaluation"
keyTakeaway: "Split the work cleanly: let deterministic code inspect topology state, parse CLI output, and dry-run candidate patches — and keep LLM tool-calling strictly optional behind policy guardrails and SQLite approval logs."
constraints:
  - label: "Synthetic, zero-confidentiality data"
    detail: "All topologies, IPs (RFC 1918 / RFC 5737), configs, and syslogs are synthetic; never pushes commands to real devices."
    kind: "security"
  - label: "Minimal runtime footprint"
    detail: "Only 5 runtime packages (fastapi, uvicorn, pydantic, httpx, python-dotenv); graph traversal, BM25, diffs, parsing, SQLite, and tests use Python stdlib."
    kind: "resource"
  - label: "Offline-first resilience"
    detail: "Must produce a verified deterministic report with zero LLM API key configured, and gracefully fall back if an LLM times out."
    kind: "operational"
  - label: "Side-effect verification before approval"
    detail: "Clone snapshot in memory, apply candidate patch, re-run diagnostics to catch follow-on issues, and reject unverified devices, IPs, or VLANs."
    kind: "technical"
alternatives:
  - approach: "Heavy agent framework + external vector DB (e.g., LangChain + embeddings)"
    strengths: "Ecosystem abstractions for multi-tool orchestration and semantic recall on paraphrased prose."
    weaknesses: "Heavy dependency surface, slower cold starts, and unnecessary overhead for concise Markdown runbooks."
    verdict: "rejected"
  - approach: "Pure LLM wrapper reading raw CLI text"
    strengths: "Fast to prototype as a single-prompt demo."
    weaknesses: "Allows the model to hallucinate IP addresses, VLANs, and unsafe CLI commands with no ground-truth check."
    verdict: "rejected"
  - approach: "Deterministic engine + stdlib BM25 + optional httpx LLM + dry-run verifier"
    strengths: "Fast (~3.96 ms offline avg), inspectable, runs offline, catches secondary faults, and minimizes dependencies."
    weaknesses: "Lexical BM25 misses heavy paraphrasing; IOS parsers target common show commands rather than full grammar."
    verdict: "selected"
decisions:
  - decision: "Only 5 runtime packages — no agent framework or vector DB"
    rationale: "BFS path tracing, BM25 search, difflib config diffs, regex CLI parsing, sqlite3 auditing, and unittest all run reliably on Python stdlib."
    tradeoff: "Custom maintenance of small stdlib utilities rather than delegating to third-party frameworks."
    revisitWhen: "Runbook corpus grows large enough that lexical BM25 misses relevant phrasing."
  - decision: "Optional LLM tool-calling over plain httpx (OpenAI / Gemini / Ollama)"
    rationale: "Avoids vendor lock-in and guarantees offline execution; logs fallback entries if the LLM times out."
    tradeoff: "Manually maintains REST tool-calling adapters per provider."
  - decision: "In-memory dry-run + guardrail verifier before operator approval"
    rationale: "Catches secondary issues immediately — e.g., creating a missing VLAN flags the follow-on missing_gateway warning."
    tradeoff: "In-memory snapshots cannot model physical optics or full Batfish forwarding planes."
workflowSteps:
  - step: "01"
    label: "Deterministic Checks"
    detail: "BFS shortest-path trace, IOS show parsing, and baseline/current config diffs."
  - step: "02"
    label: "BM25 Runbook Lookup"
    detail: "Pure-Python ranking over 4 local Markdown runbooks in runbooks/."
  - step: "03"
    label: "Optional LLM Loop"
    detail: "OpenAI, Gemini, or Ollama investigates via tools; clean offline fallback."
  - step: "04"
    label: "Dry-Run & SQLite Audit"
    detail: "Clone snapshot, verify guardrails, and persist operator approve/reject decisions."
isTemplatePlaceholder: false
---

## 1. Project Overview

**NetOps RCA** is a self-contained network incident troubleshooting tool for synthetic enterprise topologies — combining deterministic L2/L3/policy checks, raw Cisco IOS CLI output parsing, config-drift diffs, pure-Python BM25 runbook lookup, optional LLM tool-calling (`openai`, `gemini`, or local `ollama`), an in-memory dry-run verifier, and SQLite approval auditing.

## 2. Problem Context

Most "AI troubleshooting" demos either wrap simple `if/else` rules in heavy agent frameworks or let an LLM guess IP addresses, VLANs, and CLI commands directly. In enterprise operations, unverified remediation proposals and opaque tool chains break operator trust quickly.

## 3. Problem Statement

How can deterministic L2/L3 topology diagnostics, config-drift inspection, runbook retrieval, and optional LLM reasoning be combined cleanly so every proposed fix is verified against a cloned snapshot, checked by guardrails, and logged for human approval?

## 4. Requirements and Constraints

- Operate exclusively on **synthetic RFC 1918 / RFC 5737 snapshots** — zero confidential or live device pushes.
- Keep runtime dependencies minimal (`fastapi`, `uvicorn`, `pydantic`, `httpx`, `python-dotenv`).
- Run cleanly in **offline mode** when no API key is configured, with automatic fallback on LLM timeout.
- Persist every diagnostic run, tool trace, and operator approve/reject decision in **SQLite**.

## 5. Understanding the System

Repository layout splits every concern into focused Python modules:

- `app/topology.py` — Multi-hop BFS path trace & L2/L3/policy checks.
- `app/parsers.py` — IOS-style `show` output parsers & config diffs (`difflib`).
- `app/runbooks.py` — Pure-Python BM25 search across 4 guides (`acls-and-firewalls.md`, `mtu-and-interfaces.md`, `routing-and-ospf.md`, `vlans-and-trunks.md`).
- `app/agent.py` & `app/llm.py` — Hybrid tool-calling loop over plain `httpx` with offline fallback.
- `app/remediation.py` — Advisory fixes, in-memory dry-run simulation, and guardrail verifier.
- `app/db.py` & `app/api.py` — SQLite audit log, approvals, FastAPI routes, and single-file dashboard (`app/static/index.html`).
- `evals/run_eval.py` & `tests/test_all.py` — 12-scenario strict benchmark & `unittest` suite run in `.github/workflows/ci.yml`.

## 6. Architecture

```mermaid
flowchart LR
  Snap["Synthetic Snapshot\n(RFC 1918 / 5737)"] --> Topo["BFS Path Trace &\nL2/L3/Policy Checks"]
  Snap --> Parse["IOS CLI Parsers &\nConfig Diff (difflib)"]
  Topo --> BM25["Pure-Python BM25\nRunbook Search"]
  Parse --> BM25
  BM25 --> Agent["Optional LLM Tool Loop\n(OpenAI / Gemini / Ollama)"]
  Agent -->|"Offline Fallback"| Ver["In-Memory Dry-Run &\nGuardrail Verifier"]
  Agent --> Ver
  Ver --> DB["SQLite Audit Log &\nHuman Approval UI"]
```

## 7. Technology Choices and Reasoning

| Layer | Technology | Why Chosen |
|---|---|---|
| API & Dashboard | FastAPI, Uvicorn, single-file HTML | Fast setup with zero frontend build step |
| Validation | Pydantic | Explicit schemas across snapshots, findings, and traces |
| Optional LLM | `httpx` (OpenAI / Gemini / Ollama) | Direct REST tool-calling without heavy agent frameworks |
| Core Logic | Python stdlib (`re`, `difflib`, `sqlite3`, BFS, BM25) | Zero external DB or vector store overhead |
| Packaging & CI | Docker, docker-compose, GitHub Actions, `evals/run_eval.py` | Repeatable evaluation gate & Render deployment |

## 8. Implementation and Important Components

- **CLI entry point (`cli.py`):** Supports `serve`, `diagnose --scenario multi_fault_outage`, and `eval --strict`.
- **12 synthetic incident scenarios (`scenarios/`):** `healthy_campus`, `trunk_missing_vlan`, `vlan_undefined`, `interface_down`, `subnet_mismatch`, `missing_gateway`, `encapsulation_mismatch`, `ospf_neighbor_down`, `bgp_session_down`, `acl_drop`, `mtu_mismatch`, and `multi_fault_outage`.
- **Secondary-fault detection:** On `vlan_undefined`, dry-run reports `warn` intentionally because creating the missing VLAN resolves `vlan_undefined` and immediately surfaces the follow-on `missing_gateway` condition.

## 9. Technical Decisions and Trade-offs

See the **Alternatives Comparison** and **Decision Ledger** in the appendix below.

## 10. Results and Evidence

Offline evaluation output documented directly in `github.com/shaa18/netops-rca` (`python -m evals.run_eval --strict` across all 12 synthetic scenarios):

| Metric | Recorded Offline Result |
|---|---|
| Exact match | **12 / 12** |
| Precision | **1.00** |
| Recall | **1.00** |
| Verifier pass | **100%** |
| Dry-run clean pass | **90%** *(intentional `warn` on `vlan_undefined` & `missing_gateway`)* |
| Average latency | **3.96 ms** *(range: 3.3 ms – 5.3 ms)* |

*Note: Results are measured strictly in offline mode against the 12 synthetic scenarios committed in `scenarios/`.*

## 11. Limitations

- Snapshots do not model physical cabling, optics, or live host firewalls (listed explicitly under `unknowns`).
- IOS CLI parsers cover common `show` commands (`ip interface brief`, `vlan brief`, `interfaces trunk`, `ip ospf neighbor`, `access-lists`) and are not a full IOS grammar.
- In-memory dry-run simulation is not a substitute for lab testing or Batfish-style full forwarding simulation.

## 12. Lessons Learned

- Separating deterministic fact extraction from optional LLM summarization keeps troubleshooting fast, testable in CI, and reliable even with zero API access.
- Re-running diagnostics after applying a simulated patch catches multi-step cascading issues before an operator ever approves a change.

## 13. Future Improvements

- Broaden CLI parser grammar coverage across additional routing and switching commands.
- Add hybrid semantic retrieval only if runbook corpus size exposes lexical BM25 blind spots.
- Expand live LLM evaluation runs alongside the existing deterministic strict CI gate.
