# Development Guide

**Project:** HealthFlow AI

**Version:** 1.0.0

**Organization:** Sentebale Digital Technologies

**Last Updated:** 21 July 2026

---

# 1. Purpose

This guide explains how to set up, develop, test, and contribute to HealthFlow AI.

It serves as the primary reference for developers working on the project.

---

# 2. Prerequisites

Before getting started, ensure the following software is installed.

| Software | Version |
|------------|----------|
| Node.js | 22+ |
| npm | Latest |
| Python | 3.12+ |
| PostgreSQL | 16+ |
| Git | Latest |
| Docker | Latest (Optional) |
| VS Code | Recommended |

---

# 3. Recommended VS Code Extensions

- Python
- Pylance
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- GitLens
- Docker
- Thunder Client
- Markdown All in One

---

# 4. Clone the Repository

```bash
git clone https://github.com/yourusername/healthflow-ai.git

cd healthflow-ai
```

---

# 5. Project Structure

```
healthflow-ai/

.ai/

backend/

frontend/

docs/

tests/

docker/

README.md

AGENTS.md

LICENSE
```

---

# 6. Environment Variables

Create the following files.

Frontend

```
frontend/.env.local
```

Backend

```
backend/.env
```

Example

```env
DATABASE_URL=

GEMINI_API_KEY=

DATAHUB_GMS_URL=

DATAHUB_TOKEN=

JWT_SECRET=

GITHUB_TOKEN=
```

Never commit `.env` files to Git.

---

# 7. Frontend Setup

Navigate to the frontend.

```bash
cd frontend
```

Install packages.

```bash
npm install
```

Run development server.

```bash
npm run dev
```

Application

```
http://localhost:3000
```

---

# 8. Backend Setup

Navigate to backend.

```bash
cd backend
```

Create virtual environment.

Windows

```bash
python -m venv .venv

.venv\Scripts\activate
```

Linux / macOS

```bash
python -m venv .venv

source .venv/bin/activate
```

Install dependencies.

```bash
pip install -r requirements.txt
```

Run backend.

```bash
uvicorn app.main:app --reload
```

Application

```
http://localhost:8000
```

Swagger

```
http://localhost:8000/docs
```

---

# 9. Database

Start PostgreSQL.

Run migrations.

```bash
alembic upgrade head
```

Create a migration.

```bash
alembic revision --autogenerate -m "Initial migration"
```

---

# 10. Docker

Build containers.

```bash
docker compose build
```

Start project.

```bash
docker compose up
```

Stop project.

```bash
docker compose down
```

---

# 11. Code Style

## Frontend

- TypeScript only
- Functional Components
- No inline CSS
- Tailwind CSS
- shadcn/ui
- Strict typing

---

## Backend

- Python type hints
- Async functions
- Pydantic models
- SQLAlchemy ORM
- Repository Pattern
- Service Layer

---

# 12. Git Workflow

Create a feature branch.

```bash
git checkout -b feature/dashboard
```

Commit changes.

```bash
git add .

git commit -m "Add dashboard page"
```

Push branch.

```bash
git push origin feature/dashboard
```

---

# 13. Branch Strategy

```
main

develop

feature/*

bugfix/*

hotfix/*
```

---

# 14. Testing

Frontend

```bash
npm run test
```

Backend

```bash
pytest
```

Run all tests before opening a Pull Request.

---

# 15. Linting

Frontend

```bash
npm run lint
```

Backend

```bash
ruff check .
```

Format Python.

```bash
black .
```

---

# 16. AI Development Workflow

HealthFlow AI uses AI-assisted development.

Before implementing a feature:

1. Read `AGENTS.md`
2. Review the relevant document in `.ai/`
3. Check the SRS for requirements
4. Verify the API specification
5. Review the database design

Do not introduce new libraries or frameworks without documenting the decision.

---

# 17. Feature Development Process

Every feature should follow this workflow.

```
Requirement

↓

Design

↓

Implementation

↓

Unit Tests

↓

Integration Tests

↓

Documentation

↓

Review

↓

Merge
```

---

# 18. Logging

Use structured logging.

Include:

- Timestamp
- Request ID
- Severity
- Component
- Message

Never log:

- Passwords
- API Keys
- JWT Tokens
- Sensitive healthcare information

---

# 19. Error Handling

Always:

- Return meaningful errors
- Log exceptions
- Validate input
- Use HTTP status codes correctly

Never expose internal stack traces to users.

---

# 20. Security Guidelines

- HTTPS only
- Environment variables for secrets
- JWT authentication
- Validate all inputs
- Parameterized SQL queries
- Escape user input where appropriate

---

# 21. Performance Guidelines

Frontend

- Lazy loading
- Code splitting
- Image optimization

Backend

- Async endpoints
- Efficient SQL queries
- Connection pooling
- Pagination

---

# 22. Documentation Requirements

Every completed feature must update:

- README.md (if applicable)
- API Specification
- Database Design (if schema changes)
- Architecture Document (if architecture changes)

---

# 23. Definition of Done

A task is complete when:

- Feature implemented
- Tests passing
- Lint passing
- Type checking passing
- Documentation updated
- Code reviewed
- No placeholder logic
- No TODO comments

---

# 24. Troubleshooting

## Frontend won't start

- Check Node.js version
- Run `npm install`
- Verify `.env.local`

---

## Backend won't start

- Activate the virtual environment
- Install dependencies
- Check `.env`
- Verify PostgreSQL is running

---

## Database connection fails

- Verify `DATABASE_URL`
- Check PostgreSQL service
- Run migrations

---

## Gemini API issues

- Confirm `GEMINI_API_KEY` is valid
- Verify internet connection
- Check Google AI Studio quota

---

## DataHub connection issues

- Verify `DATAHUB_GMS_URL`
- Check `DATAHUB_TOKEN`
- Ensure the DataHub instance is accessible

---

# 25. Future Improvements

Planned enhancements include:

- CI/CD with GitHub Actions
- Automated deployments
- Kubernetes support
- Monitoring with Prometheus and Grafana
- End-to-end testing
- Multi-tenancy
- Enterprise authentication

---

# 26. Support

For development questions:

- Review the project documentation
- Check `AGENTS.md`
- Review the `.ai` folder
- Open a GitHub Issue

---

# Conclusion

This Development Guide establishes the standard workflow for building and maintaining HealthFlow AI. Following these practices ensures the project remains maintainable, secure, and consistent as it evolves.