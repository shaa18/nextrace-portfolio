---
projectSlug: "mindaura-burnout-detection"
subtitle: "Documented full-stack AI/ML burnout-detection & wellness platform combining behavioral/sentiment inputs, FastAPI REST APIs, React/Chart.js dashboard, and scheduled reports — currently represented publicly by its README and demo video."
statusNote: "Verified transparently from github.com/shaa18/MindAura--AI-powered-Burnout-detection-and-Wellness (pushed Jul 2026) and YouTube demo. IMPORTANT: Public repo root currently contains README.md and node_modules/ only — frontend/ and backend/ source code is not yet pushed."
role: "Author (documented project)"
timeframe: "2025 – 2026"
readingScope: "AI/ML Pipeline Design, Full-Stack Architecture, Documentation"
keyTakeaway: "Separating data ingestion, ML inference (FastAPI), visualization (React), and scheduled reporting makes a wellness analytics pipeline modular — and public repository hygiene requires committing actual source code while gitignoring node_modules/."
workflowSteps:
  - step: "01"
    label: "Data Collection"
    detail: "Behavioral activity logs, sentiment scores, sleep data, and communication patterns."
  - step: "02"
    label: "Preprocess & Infer"
    detail: "Feature engineering and ML/NLP inference served behind FastAPI REST APIs."
  - step: "03"
    label: "Dashboard Views"
    detail: "React + Chart.js analytics, explainable insights, and wellness recommendations."
  - step: "04"
    label: "Scheduled Reports"
    detail: "Python scheduler triggers recurring automated email wellness reports."
isTemplatePlaceholder: false
---

> **Evidence Transparency Note:** Inspection of `github.com/shaa18/MindAura--AI-powered-Burnout-detection-and-Wellness` found **`README.md` and `node_modules/`** at the repository root — the `frontend/` and `backend/` source directories outlined in the README are **not currently pushed** to GitHub. Therefore, everything below strictly reflects the documented architecture and recorded YouTube walkthrough without claiming source-code verification or unverified ML accuracy metrics.

## 1. Project Overview

**MindAura** is a documented full-stack AI/ML application designed to estimate burnout risk from behavioral and sentiment signals and surface interpretable wellness insights via a REST API and interactive dashboard.

## 2. Problem Context

Predicting burnout risk from fragmented behavioral logs is difficult to act on when predictions appear as opaque single numbers without context or trend visibility.

## 3. Problem Statement

How can behavioral and sentiment inputs be routed through a modular ML/NLP inference backend and presented with interpretable trend analytics and recommendations through a decoupled frontend?

## 4. Requirements and Constraints

- Decouple **data processing & ML inference** (FastAPI) from the **interactive dashboard** (React) for independent deployment.
- Present **explainable insights** alongside risk predictions rather than bare scores.
- Support recurring automated wellness reports via a scheduler.

## 5. Understanding the System

Documented repository layout (`frontend/`, `backend/main.py`, `burnout_predictor.py`, `sentiment_analyzer.py`, `scheduler.py`, `database.py`, `model.pkl`, `data/`). *Source modules remain pending upload to the public GitHub repository.*

## 6. Architecture

*Proposed / README-documented architecture (source directories pending public commit).*

```mermaid
flowchart TB
  Input["Activity, Sentiment,\nSleep & Comms Data"] --> Prep["Preprocessing &\nFeature Engineering"]
  Prep --> ML["ML / NLP Inference\n(Scikit-learn, NLTK, Transformers)"]
  ML --> API["FastAPI REST API\n(SQLite)"]
  API --> UI["React + Tailwind +\nChart.js Dashboard"]
  API --> Sched["Python Scheduler\n(Automated Reports)"]
```

## 7. Technology Choices and Reasoning *(Documented in README)*

| Layer | Documented Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS, Chart.js |
| Backend | Python, FastAPI, Uvicorn |
| Machine Learning & NLP | Scikit-learn, Pandas, NumPy, NLTK, Transformers |
| Persistence & Jobs | SQLite, Python Scheduler |
| Target Hosting | Vercel (Frontend), Render / Railway (Backend) |

## 8. Implementation and Important Components

- **Publicly verifiable today:** Full architecture documentation, interface preview screenshots linked inside the README, and the recorded [YouTube demo walkthrough](https://youtu.be/PcRpeq2zn9E).
- **Pending repo sync:** Committing `frontend/` and `backend/` source code into the public GitHub repository.

## 9. Technical Decisions and Trade-offs

- Decoupling the React frontend from the FastAPI inference API simplifies independent deployment and isolates Python ML dependencies from UI tooling.

## 10. Results and Evidence

- Recorded walkthrough demo: [youtu.be/PcRpeq2zn9E](https://youtu.be/PcRpeq2zn9E).
- *No ML accuracy, F1, or user-impact metrics are claimed without committed evaluation scripts and dataset documentation.*

## 11. Limitations

- **Public repo hygiene gap:** `frontend/` and `backend/` source files are missing from GitHub while `node_modules/` was committed at the repository root.
- Dataset provenance, privacy safeguards, and explicit non-clinical disclaimers are not yet documented in the repo.

## 12. Lessons Learned

- Always verify the committed Git tree from a clean clone (and configure `.gitignore` before the first commit) so public repositories faithfully represent the working codebase.

## 13. Future Improvements

- Commit clean `frontend/` and `backend/` source files, remove `node_modules/` from Git history, and add `.gitignore`.
- Document dataset sources, validation methodology, evaluation metrics, and clear non-medical/wellness disclaimers.
