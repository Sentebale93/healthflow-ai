# Project Charter

| **Project Information** | **Details** |
|-------------------------|-------------|
| **Project Name** | HealthFlow AI |
| **Organization** | Sentebale Digital Technologies |
| **Hackathon** | Build with DataHub: The Agent Hackathon 2026 |
| **Challenge Category** | Production ML Agents |
| **Project Type** | AI-Powered Healthcare Metadata Intelligence Platform |
| **Version** | 1.0.0 |
| **Document Status** | Draft |
| **Project Owner** | Angel Sentebale Ngaka |
| **Last Updated** | 21 July 2026 |

---

# Executive Summary

HealthFlow AI is an enterprise-grade, AI-powered healthcare metadata intelligence platform that enables healthcare organizations to detect, understand, and resolve data issues before they impact machine learning models, analytics systems, or patient care.

The platform uses **DataHub** as the authoritative metadata platform and **Google Gemini** as the reasoning engine to analyze metadata, lineage, and operational risks.

Instead of simply identifying technical failures, HealthFlow AI provides contextual explanations, evaluates downstream business impact, and recommends remediation steps to engineering teams.

This project demonstrates how metadata-aware AI agents can improve the reliability, governance, and observability of modern healthcare data platforms.

---

# Vision Statement

To become the trusted AI platform that transforms healthcare metadata into actionable intelligence, enabling organizations to proactively protect their data ecosystems and improve confidence in AI-driven healthcare systems.

---

# Mission Statement

To build a multi-agent AI platform that continuously monitors healthcare metadata, identifies operational risks, explains business impact, and assists engineering teams in resolving issues before patient services are affected.

---

# Problem Statement

Healthcare organizations operate highly interconnected data ecosystems consisting of electronic health records, laboratory systems, pharmacy systems, imaging platforms, billing systems, analytics platforms, and machine learning models.

These systems exchange metadata continuously.

Small metadata changes such as:

- Schema modifications
- Missing columns
- Pipeline failures
- Broken lineage
- Incorrect ownership
- Missing documentation

can silently affect downstream systems.

Consequences include:

- Broken dashboards
- Incorrect analytics
- Failed ML predictions
- Increased operational risk
- Reduced trust in data
- Delayed patient services

Traditional monitoring systems identify failures but rarely explain their operational impact or recommend corrective actions.

HealthFlow AI addresses this challenge using DataHub's metadata graph combined with AI reasoning.

---

# Project Objectives

## Primary Objectives

- Integrate with DataHub.
- Analyze healthcare metadata.
- Detect schema changes.
- Trace upstream and downstream lineage.
- Identify impacted machine learning models.
- Assess operational risk.
- Generate remediation recommendations.
- Update DataHub with findings.
- Provide an intuitive web dashboard.

---

## Secondary Objectives

- Demonstrate practical enterprise AI.
- Showcase meaningful use of DataHub.
- Produce a reusable open-source project.
- Provide a reference architecture for metadata-aware AI systems.

---

# Business Goals

HealthFlow AI aims to help organizations:

- Reduce production incidents.
- Improve AI reliability.
- Increase confidence in healthcare analytics.
- Improve metadata governance.
- Accelerate incident response.
- Reduce operational costs.
- Support compliance initiatives.

---

# Project Scope

## In Scope

- Metadata Analysis
- Schema Comparison
- Dataset Discovery
- Lineage Analysis
- ML Impact Analysis
- Risk Assessment
- AI Recommendations
- GitHub Issue Generation
- DataHub Integration
- Interactive Dashboard
- Reporting
- Audit Logging

---

## Out of Scope

The following are intentionally excluded from the hackathon MVP:

- Electronic Health Record storage
- Patient management
- Appointment scheduling
- Clinical decision support
- Prescription management
- Billing systems
- Real patient data
- Authentication with hospital identity providers

---

# Stakeholders

## Primary Stakeholders

- Healthcare Data Engineers
- Machine Learning Engineers
- Platform Engineers
- Data Architects
- Data Governance Teams

---

## Secondary Stakeholders

- Compliance Officers
- Hospital Administrators
- Clinical Researchers
- Executive Leadership
- Software Developers

---

# Deliverables

The project will deliver:

- Responsive Web Application
- FastAPI Backend
- Next.js Frontend
- LangGraph Multi-Agent System
- Google Gemini Integration
- DataHub Integration
- PostgreSQL Database
- Public GitHub Repository
- Apache 2.0 License
- Complete Technical Documentation
- Demonstration Video

---

# Success Criteria

The project will be considered successful when it can:

- Connect to DataHub.
- Retrieve metadata successfully.
- Detect schema changes.
- Analyze lineage.
- Identify affected datasets.
- Detect impacted ML models.
- Generate AI-powered explanations.
- Recommend corrective actions.
- Update DataHub.
- Generate GitHub Issues.
- Display findings through a responsive dashboard.

---

# Functional Success Metrics

| Metric | Target |
|---------|--------|
| Metadata Retrieval | 100% successful |
| Schema Detection | Accurate detection of changes |
| Lineage Analysis | Complete dependency tracing |
| AI Recommendations | Context-aware explanations |
| Dashboard | Fully responsive |
| Documentation | Complete |
| Public Repository | Available |
| Demo Video | Under 3 minutes |

---

# Constraints

- 20-day development timeline.
- Open-source repository.
- Apache 2.0 license.
- Public GitHub repository required.
- Three-minute demonstration video.
- Meaningful integration with DataHub.
- Internet connection required for AI services.

---

# Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Learning DataHub APIs | High | Focus on core integration first |
| Limited development time | High | Prioritize MVP features |
| AI API limitations | Medium | Cache responses and simplify prompts |
| Integration complexity | High | Modular architecture and iterative testing |
| Scope creep | High | Deliver one polished workflow |

---

# Assumptions

The project assumes:

- DataHub metadata is available.
- Google Gemini API is accessible.
- Healthcare datasets are represented with sample or synthetic data.
- Users have modern web browsers.
- Docker is available for local development.

---

# Milestones

## Sprint 1 – Foundation

- Project setup
- Documentation
- Next.js frontend
- FastAPI backend
- DataHub integration

---

## Sprint 2 – Intelligence

- Multi-agent orchestration
- Schema detection
- Lineage analysis
- Risk assessment
- Dashboard implementation

---

## Sprint 3 – Polish

- Testing
- Documentation
- Deployment
- Demo recording
- Hackathon submission

---

# Acceptance Criteria

The project is accepted when:

- All MVP features are functional.
- Documentation is complete.
- The application demonstrates meaningful DataHub integration.
- AI agents provide useful reasoning based on metadata.
- The application can be deployed successfully.
- Judges can reproduce the project using the provided documentation.

---

# Long-Term Vision

Although developed for the DataHub Agent Hackathon, HealthFlow AI is intended to evolve into a commercial enterprise platform capable of supporting healthcare organizations with metadata intelligence, AI-assisted operations, and governance.

Future versions may include:

- Predictive incident detection
- Compliance monitoring
- Real-time observability
- Multi-cloud support
- Integration with additional healthcare systems
- Enterprise authentication
- Collaboration features
- Mobile companion application

---

# Project Approval

| Role | Name |
|------|------|
| Project Owner | Angel Sentebale Ngaka |
| Organization | Sentebale Digital Technologies |
| Status | Approved for Development |