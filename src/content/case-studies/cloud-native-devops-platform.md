---
projectSlug: "cloud-native-devops-platform"
subtitle: "Production-inspired Java 17 Spring Boot microservice demonstrating an end-to-end DevOps workflow across Jenkins, GitHub Actions (JaCoCo), SonarQube, Artifactory, non-root multi-stage Docker builds, and Kubernetes."
statusNote: "Verified directly from github.com/shaa18/cloud-native-devops-platform (pushed Dec 2026)."
role: "Solo Author / Builder"
timeframe: "Dec 2026"
readingScope: "CI/CD, Docker Hardening, Kubernetes, Quality Gates"
keyTakeaway: "Intentionally keep the application small so every engineering decision focuses on build repeatability, non-root container hardening, automated quality gating, and Kubernetes health probes."
constraints:
  - label: "Minimal service scope"
    detail: "Keep endpoints intentionally simple (/, /status, /info, /actuator/health) so the DevOps pipeline remains the primary focus."
    kind: "operational"
  - label: "Hardened runtime container"
    detail: "Multi-stage Docker build producing a lightweight image running as a non-root user."
    kind: "security"
  - label: "Secrets excluded from Git"
    detail: "Private registry pull credentials generated via k8s/secret.yaml.example while k8s/secret.yaml is gitignored."
    kind: "security"
  - label: "Zero-downtime health-gated rollouts"
    detail: "Kubernetes probes use Spring Boot Actuator (/actuator/health) alongside CPU/memory requests and limits."
    kind: "technical"
alternatives:
  - approach: "Helm charts / Kustomize multi-environment templating"
    strengths: "Scales cleanly when managing staging, QA, and multi-region prod overrides."
    weaknesses: "Adds templating abstraction unnecessary for a single-service reference setup."
    verdict: "deferred"
  - approach: "Plain Kubernetes manifests + deploy.sh"
    strengths: "Readable, explicit deployment ordering (namespace → secret → deployment → service) with zero extra CLI tooling."
    weaknesses: "Requires manual parameter updates across environments later."
    verdict: "selected"
decisions:
  - decision: "Spring Boot Actuator (/actuator/health) for K8s probes"
    rationale: "Provides standardized, production-ready health status for liveness and readiness probes."
    tradeoff: "Exposes actuator dependency and requires careful endpoint exposure configuration."
  - decision: "Explicit CPU & memory requests/limits"
    rationale: "Prevents runaway container resource usage and improves Kubernetes scheduler placement."
    tradeoff: "Requires realistic baseline tuning as load patterns evolve."
  - decision: "Dual CI coverage: Jenkinsfile + GitHub Actions"
    rationale: "Demonstrates full enterprise Jenkins stages (SonarQube, Artifactory, K8s) while also running automated GitHub Actions builds with JaCoCo coverage report archiving."
    tradeoff: "Two CI definitions to keep aligned as Maven or Docker stages change."
workflowSteps:
  - step: "01"
    label: "Build & Test"
    detail: "Maven compiles Java 17 Spring Boot service and executes unit tests (+ JaCoCo)."
  - step: "02"
    label: "Quality Gate"
    detail: "SonarQube inspects code quality before artifact promotion."
  - step: "03"
    label: "Publish & Containerize"
    detail: "Artifactory publishes the JAR; multi-stage non-root Dockerfile builds the image."
  - step: "04"
    label: "Kubernetes Rollout"
    detail: "deploy.sh applies namespace, secret, deployment, and service with health probes."
isTemplatePlaceholder: false
---

## 1. Project Overview

**Cloud Native DevOps Platform** is a Java 17 Spring Boot service designed specifically to demonstrate a complete, repeatable CI/CD workflow — covering automated build and unit tests, SonarQube analysis and quality gating, Artifactory publishing, hardened non-root Docker packaging, and Kubernetes deployment.

## 2. Problem Context

Tutorial projects often stop at running a container locally with `docker run`. Moving an artifact safely toward cluster deployment requires coordinating quality gates, artifact repositories, non-root runtime packaging, secret handling, resource limits, and health probes.

## 3. Problem Statement

How can a modular Spring Boot service progress cleanly from source commit to Kubernetes deployment using clear, auditable CI/CD stages without over-engineering deployment tooling?

## 4. Requirements and Constraints

- Provide lightweight HTTP endpoints (`/`, `/status`, `/info`, `/actuator/health`) on port `8080`.
- Package runtime artifacts as **non-root multi-stage Docker images**.
- Enforce automated testing, **SonarQube quality gating**, and **Artifactory publishing** inside Jenkins.
- Keep registry credentials out of version control (`k8s/secret.yaml.example` template; `k8s/secret.yaml` ignored).

## 5. Understanding the System

Key inspected repository files:

- `src/main/java/com/shashank/platform/controller/AppController.java` + unit tests (`AppControllerTest.java`, `CloudNativeDevOpsPlatformApplicationTests.java`).
- `Dockerfile` (multi-stage non-root build) & `pom.xml` (Java 17 / Maven).
- `Jenkinsfile` (full enterprise pipeline) & `.github/workflows/ci.yml` (build, test, JaCoCo report archive, Docker image build).
- `sonar-project.properties`, `k8s/` (`namespace.yaml`, `deployment.yaml`, `service.yaml`, `secret.yaml.example`), and `deploy.sh`.

## 6. Architecture

```mermaid
flowchart LR
  Src["Spring Boot\n(Java 17 / Maven)"] --> CI["Jenkinsfile &\nGitHub Actions CI"]
  CI --> Test["Unit Tests &\nJaCoCo Coverage"]
  Test --> Sonar["SonarQube\nQuality Gate"]
  Sonar --> Arti["Artifactory\nJAR Publish"]
  Arti --> Docker["Non-Root Multi-Stage\nDocker Build"]
  Docker --> K8s["Kubernetes\n(namespace → secret → deploy → svc)"]
  K8s --> Health["/actuator/health\nLiveness & Readiness"]
```

## 7. Technology Choices and Reasoning

| Layer | Technology | Role |
|---|---|---|
| Application | Java 17, Spring Boot, Maven | Intentionally compact REST service + Actuator health endpoint |
| CI/CD | Jenkins, GitHub Actions, Bash (`deploy.sh`) | Pipeline automation, JaCoCo archiving & ordered K8s apply |
| Quality & Artifacts | SonarQube, Artifactory, JaCoCo | Coverage, static analysis gating & versioned JAR storage |
| Runtime | Docker (non-root multi-stage), Kubernetes | Hardened container image, probes, CPU/memory limits |

## 8. Implementation and Important Components

- **Application Endpoints:** `GET /`, `GET /status`, `GET /info`, and `GET /actuator/health`.
- **Ordered Deployment (`deploy.sh`):** Applies `namespace.yaml`, generated `secret.yaml`, `deployment.yaml`, and `service.yaml` in sequence.
- **Health & Resource Controls:** Uses Actuator `/actuator/health` for liveness and readiness probes alongside explicit CPU and memory requests/limits.

## 9. Technical Decisions and Trade-offs

See the **Alternatives Comparison** and **Decision Ledger** in the appendix below. Plain Kubernetes manifests were deliberately chosen over Helm/Kustomize to keep the single-environment setup readable.

## 10. Results and Evidence

- Verified repository structure includes complete Spring Boot source & tests, `Dockerfile`, `Jenkinsfile`, `.github/workflows/ci.yml` (JaCoCo report archiving), `sonar-project.properties`, `k8s/` manifests, and `deploy.sh`.
- *No synthetic throughput or deployment-duration percentages are claimed without measured benchmark logs.*

## 11. Limitations

- Assumes a private container registry and externally configured Jenkins credentials (`docker registry details` must be updated per environment).
- Single-environment plain manifests — no Helm charts or Kustomize overlays yet.
- Prometheus/Grafana metrics and centralized logging are documented as future work rather than implemented in this repo.

## 12. Lessons Learned

- Keeping the sample application small makes pipeline security (non-root builds, gitignored pull secrets, quality gates) and cluster reliability (probes, resource limits) easy to inspect end to end.

## 13. Future Improvements

- Add Helm charts for multi-environment deployments.
- Integrate Prometheus and Grafana monitoring plus centralized logging.
