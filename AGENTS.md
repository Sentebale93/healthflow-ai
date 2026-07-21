# AGENTS.md

# HealthFlow AI

**Version:** 1.0.0

**Organization:** Sentebale Digital Technologies

**Hackathon:** Build with DataHub: The Agent Hackathon 2026

**Challenge Category:** Production ML Agents

---

# Purpose

This document defines how AI coding assistants and developers should contribute to HealthFlow AI.

HealthFlow AI is an enterprise-grade, AI-powered healthcare metadata intelligence platform built on DataHub. Every implementation must prioritize maintainability, security, explainability, and production-quality code.

This repository is intended to be developed collaboratively by humans and AI coding assistants.

---

# Project Mission

Build an intelligent healthcare platform capable of detecting metadata changes, analyzing lineage, protecting machine learning models, and recommending remediation before healthcare operations are affected.

---

# AI Development Principles

Every generated feature must be:

- Production ready
- Well documented
- Secure by default
- Type safe
- Testable
- Modular
- Reusable
- Explainable

Avoid shortcuts.

Do not generate placeholder implementations unless explicitly requested.

---

# Technology Stack

## Frontend

- Next.js (Latest)
- TypeScript
- React
- Tailwind CSS
- shadcn/ui
- React Query

---

## Backend

- FastAPI
- Python 3.12+
- LangGraph
- Google Gemini API
- SQLAlchemy
- Alembic
- Pydantic

---

## Database

PostgreSQL

---

## Metadata Platform

DataHub

Use:

- DataHub MCP Server
- DataHub Metadata Graph
- DataHub APIs

---

# Architecture

Follow Clean Architecture.

```
Presentation Layer

↓

Application Layer

↓

Domain Layer

↓

Infrastructure Layer
```

Never place business logic inside UI components.

Never access the database directly from API routes.

Always use services.

Always use repositories.

---

# Folder Structure

```
healthflow-ai/

frontend/

backend/

agents/

shared/

docs/

tests/

.ai/

scripts/

docker/
```

Keep folders organized by feature whenever possible.

---

# Runtime AI Agents

HealthFlow AI consists of multiple specialized runtime agents.

## 1. Schema Agent

Purpose

Detect schema changes.

Responsibilities

- Detect added columns
- Detect removed columns
- Detect renamed fields
- Compare schema versions
- Generate migration suggestions

Never modify production schemas.

Only recommend actions.

---

## 2. Lineage Agent

Purpose

Understand metadata relationships.

Responsibilities

- Analyze upstream lineage
- Analyze downstream lineage
- Detect broken dependencies
- Trace affected datasets
- Identify impacted dashboards

---

## 3. ML Impact Agent

Purpose

Protect machine learning models.

Responsibilities

- Detect impacted models
- Analyze affected features
- Estimate prediction risk
- Recommend retraining
- Generate model reports

---

## 4. Risk Assessment Agent

Purpose

Calculate operational impact.

Responsibilities

- Calculate severity
- Calculate business impact
- Estimate patient safety impact
- Prioritize incidents

Severity Levels

- Critical
- High
- Medium
- Low

---

## 5. Remediation Agent

Purpose

Recommend corrective actions.

Responsibilities

- SQL recommendations
- Pipeline fixes
- dbt recommendations
- Metadata improvements
- Documentation updates

Never automatically execute fixes.

Only recommend them.

---

## 6. Reporting Agent

Purpose

Communicate findings.

Responsibilities

- Generate reports
- Create GitHub Issues
- Update DataHub
- Generate incident summaries
- Build audit reports

---

# Agent Communication

Agents communicate through LangGraph.

Each agent performs a single responsibility.

Agents never overwrite each other's outputs.

The orchestrator coordinates execution.

---

# Coding Standards

## General

- Use meaningful names.
- Keep functions small.
- Prefer readability over cleverness.
- Avoid duplication.
- Follow SOLID principles.
- Follow DRY principles.

---

## TypeScript

- Strict Mode
- No "any"
- Functional Components
- Server Components by default
- Use Zod validation

---

## Python

- Type hints required
- Async where appropriate
- Pydantic validation
- Repository pattern
- Service layer
- Modular packages

---

# API Standards

REST API

Version all endpoints.

```
/api/v1/
```

Every endpoint must include:

- Validation
- Error handling
- Logging
- Documentation

---

# Database Standards

PostgreSQL

Requirements

- UUID primary keys
- Foreign keys
- CreatedAt
- UpdatedAt
- Soft deletes where appropriate
- Indexed lookup fields

Never expose database models directly.

Always use DTOs.

---

# Security

Never expose secrets.

Never hardcode API keys.

Always use environment variables.

Validate every request.

Sanitize every input.

Never trust external systems.

Never log sensitive healthcare information.

---

# Google Gemini Guidelines

Use Google Gemini as the reasoning engine.

Responsibilities

- Metadata reasoning
- Business impact explanations
- Incident summaries
- Recommendation generation

Never use Gemini as the source of truth.

DataHub is always the authoritative metadata source.

---

# DataHub Rules

Always retrieve metadata from DataHub.

Never fabricate:

- schemas
- lineage
- ownership
- metadata

If metadata cannot be found, clearly state that.

Never hallucinate metadata.

---

# Logging

Use structured logging.

Every error should contain:

- Timestamp
- Component
- Correlation ID
- Severity
- Message

---

# Error Handling

Never silently ignore errors.

Return meaningful error messages.

Recover gracefully whenever possible.

---

# Testing

Every feature requires:

- Unit tests
- Integration tests
- API tests

Critical workflows should include end-to-end tests.

---

# Documentation

Every feature must update:

- README
- API documentation
- Architecture documentation (if affected)

---

# Performance

Prioritize:

- Fast API responses
- Efficient database queries
- Cached metadata where appropriate
- Lazy loading on the frontend

---

# Accessibility

Frontend must meet WCAG 2.1 AA standards.

Support:

- Keyboard navigation
- Screen readers
- High contrast
- Responsive layouts

---

# Deployment

Frontend

- Vercel

Backend

- Railway

Database

- PostgreSQL

Containerization

- Docker

---

# Definition of Done

A feature is complete only if:

- Requirements are implemented.
- Code builds successfully.
- Tests pass.
- Documentation is updated.
- Lint passes.
- Type checking passes.
- Security review completed.
- No placeholder code remains.

---

# AI Coding Assistant Instructions

Before generating code:

1. Read this AGENTS.md.
2. Read the relevant file in the `.ai` directory.
3. Review the corresponding document in the `/docs` folder.
4. Follow the project architecture.
5. Reuse existing components before creating new ones.
6. Generate production-quality code only.
7. Explain assumptions when requirements are ambiguous.

Do not introduce new frameworks, libraries, or architectural patterns without a clear justification.

---

# Guiding Principle

**DataHub provides the truth.**

**Gemini provides the reasoning.**

**HealthFlow AI provides the intelligence.**