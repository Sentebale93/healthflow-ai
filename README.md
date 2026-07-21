# 🏥 HealthFlow AI

> **AI-Powered Healthcare Data Intelligence Built on DataHub**

![Hackathon](https://img.shields.io/badge/Hackathon-DataHub%20Agent%20Hackathon%202026-blue)
![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)
![Next.js](https://img.shields.io/badge/Frontend-Next.js-black)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688)
![Python](https://img.shields.io/badge/Python-3.12-blue)
![DataHub](https://img.shields.io/badge/Metadata-DataHub-orange)
![Google Gen AI](https://img.shields.io/badge/AI-Google%20Gen%20AI-purple)

---

## 🌍 Overview

HealthFlow AI is an enterprise AI platform that helps healthcare organizations identify, understand, and resolve data issues **before they impact machine learning models, analytics dashboards, clinical workflows, or patient care.**

Built for the **Build with DataHub: The Agent Hackathon 2026**, HealthFlow AI leverages **DataHub's metadata graph, lineage, and context** to power intelligent AI agents capable of understanding complex healthcare data ecosystems.

Instead of simply detecting technical failures, HealthFlow AI explains **business impact**, recommends **corrective actions**, and helps engineering teams resolve issues faster.

---

# 🎯 Problem Statement

Modern hospitals depend on hundreds of interconnected datasets.

Examples include:

- Electronic Health Records (EHR)
- Laboratory Systems
- Pharmacy Systems
- Imaging Systems
- Billing Platforms
- Data Warehouses
- Machine Learning Models
- Business Intelligence Dashboards

A simple schema change or broken pipeline can silently affect downstream systems.

Current monitoring tools typically answer:

> **"Something failed."**

HealthFlow AI answers:

> **"What failed, why it matters, who is affected, and how to fix it."**

---

# 💡 Our Solution

HealthFlow AI combines:

- **DataHub**
- **Large Language Models**
- **Multi-Agent AI**
- **Metadata Intelligence**
- **Healthcare Context**

to proactively monitor healthcare data systems.

When metadata changes occur, AI agents collaborate to:

- Detect schema changes
- Trace upstream and downstream lineage
- Identify affected ML models
- Estimate business impact
- Recommend remediation
- Create GitHub Issues
- Update DataHub
- Notify engineering teams

---

# 🚀 Features

## AI Agents

- Schema Change Detection
- Metadata Analysis
- Lineage Analysis
- ML Impact Assessment
- Risk Scoring
- Automated Recommendations
- Report Generation

---

## Data Intelligence

- Dataset Discovery
- Schema Comparison
- Column-Level Lineage
- Metadata Search
- Ownership Tracking
- Dependency Analysis

---

## Automation

- GitHub Issue Creation
- DataHub Write-back
- AI Generated Reports
- Audit Logs
- Incident Summaries

---

## Dashboard

- Executive Overview
- Dataset Explorer
- Lineage Visualizer
- ML Model Dashboard
- Risk Center
- Alerts
- Reports

---

# 🏗 Architecture

```
                    ┌──────────────────────┐
                    │     Next.js UI       │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    FastAPI Backend   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    LangGraph Agent   │
                    │      Orchestrator    │
                    └──────────┬───────────┘
                               │
        ┌──────────────────────┼─────────────────────┐
        ▼                      ▼                     ▼
 ┌────────────┐         ┌──────────────┐      ┌──────────────┐
 │  DataHub   │         │  Google Gen  │      │ PostgreSQL   │
 │ Metadata   │         │   AI Reasoning  │      │ Application  │
 └────────────┘         └──────────────┘      └──────────────┘
```

---

# 🤖 AI Agent Architecture

HealthFlow AI consists of specialized autonomous agents.

| Agent | Responsibility |
|---------|---------------|
| Schema Agent | Detect metadata changes |
| Lineage Agent | Analyze upstream/downstream lineage |
| ML Impact Agent | Protect production ML models |
| Risk Assessment Agent | Calculate operational risk |
| Remediation Agent | Recommend corrective actions |
| Reporting Agent | Generate reports and GitHub Issues |

---

# 🛠 Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

## Backend

- FastAPI
- Python 3.12
- LangGraph
- Google Gen AI SDK

## Metadata Platform

- DataHub MCP Server

## Database

- PostgreSQL

## Infrastructure

- Docker
- Docker Compose
- GitHub Actions

## Deployment

- Vercel
- Railway

---

# 📂 Project Structure

```
healthflow-ai/

├── .ai/
├── backend/
├── frontend/
├── docs/
├── tests/
├── README.md
├── AGENTS.md
├── LICENSE
└── JUDGES_GUIDE.md
```

---

# 🔄 Workflow

```
Healthcare Metadata

        │

        ▼

DataHub Metadata Graph

        │

        ▼

AI Agent Orchestrator

        │

        ▼

Metadata Analysis

        │

        ▼

Risk Detection

        │

        ▼

Business Impact Analysis

        │

        ▼

Recommended Fixes

        │

        ▼

GitHub Issue

        │

        ▼

DataHub Update

        │

        ▼

Dashboard
```

---

# 📸 Screenshots

Coming Soon

---

# 🎥 Demo

Coming Soon

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/healthflow-ai.git
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

# 🔑 Environment Variables

Create a `.env` file.

```env
OPENAI_API_KEY=

DATAHUB_GMS_URL=

DATAHUB_TOKEN=

DATABASE_URL=

GITHUB_TOKEN=
```

---

# 🧪 Running Tests

Frontend

```bash
npm test
```

Backend

```bash
pytest
```

---

# 📚 Documentation

| Document | Description |
|------------|-------------|
| AGENTS.md | AI agent development guide |
| Project Charter | Project goals and scope |
| SRS | Software Requirements Specification |
| System Architecture | Technical architecture |
| API Documentation | REST API reference |
| Database Design | Database schema |
| Deployment Guide | Deployment instructions |
| Judges Guide | Hackathon judging walkthrough |

---

# 🛣 Roadmap

## Phase 1

- Project Foundation
- DataHub Integration
- Dashboard

---

## Phase 2

- AI Agents
- Metadata Intelligence
- ML Impact Analysis

---

## Phase 3

- Deployment
- Testing
- Documentation
- Demo Video

---

# 🤝 Contributing

Contributions are welcome.

Please read:

- CONTRIBUTING.md
- CODE_OF_CONDUCT.md

---

# 📄 License

Licensed under the Apache 2.0 License.

---

# 🙏 Acknowledgements

- DataHub
- Google Gen AI
- LangGraph
- Next.js
- FastAPI
- PostgreSQL
- Vercel

---

# 👩‍💻 Developed By

**Sentebale Digital Technologies**

Empowering businesses through innovative software solutions.

---

# 🏆 Built For

**Build with DataHub: The Agent Hackathon 2026**

Challenge Category:

**Production ML Agents**

---