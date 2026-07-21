# System Architecture

**Project:** HealthFlow AI

**Version:** 1.0.0

**Organization:** Sentebale Digital Technologies

**Last Updated:** 21 July 2026

---

# 1. Overview

HealthFlow AI is an AI-powered healthcare metadata intelligence platform built on top of DataHub.

The system continuously monitors metadata changes, analyzes data lineage, assesses downstream machine learning impacts, and provides AI-powered recommendations before operational issues affect healthcare services.

The application follows **Clean Architecture**, **Domain-Driven Design (DDD)** principles, and a **Vertical Slice Architecture** to promote maintainability, scalability, and testability.

---

# 2. Architectural Goals

The architecture is designed to achieve the following goals:

- Modular
- Scalable
- Secure
- Cloud-ready
- AI-first
- Metadata-driven
- Easy to test
- Easy to extend

---

# 3. High-Level Architecture

```

┌────────────────────────────────────────────────────────────┐
│ Users │
│ │
│ • Data Engineers │
│ • ML Engineers │
│ • Platform Engineers │
└──────────────────────┬─────────────────────────────────────┘
│
▼
┌────────────────────────────────────────────────────────────┐
│ Next.js Frontend │
│ │
│ Dashboard │
│ Alerts │
│ Reports │
│ Metadata Explorer │
└──────────────────────┬─────────────────────────────────────┘
│
▼
┌────────────────────────────────────────────────────────────┐
│ FastAPI Backend │
│ │
│ REST API │
│ Authentication │
│ Business Logic │
└──────────────────────┬─────────────────────────────────────┘
│
▼
┌────────────────────────────────────────────────────────────┐
│ LangGraph Agent Orchestrator │
└──────────────────────┬─────────────────────────────────────┘
│
┌─────────────┼─────────────┐
▼ ▼ ▼
Schema Lineage ML Impact
Agent Agent Agent
│
▼
┌────────────────────────────────────────────────────────────┐
│ Google Gemini │
│ AI Reasoning │
└──────────────────────┬─────────────────────────────────────┘
│
▼
┌────────────────────────────────────────────────────────────┐
│ DataHub Metadata Platform │
│ │
│ Metadata │
│ Lineage │
│ Ownership │
│ Schemas │
└──────────────────────┬─────────────────────────────────────┘
│
▼
┌────────────────────────────────────────────────────────────┐
│ PostgreSQL │
└────────────────────────────────────────────────────────────┘
