# API Specification

**Project:** HealthFlow AI

**Version:** 1.0.0

**Organization:** Sentebale Digital Technologies

**Last Updated:** 21 July 2026

---

# 1. Overview

HealthFlow AI exposes a RESTful API that enables the frontend, AI agents, and external integrations to interact with the platform.

The API follows REST principles and returns JSON responses.

---

# 2. Base URL

Development

```
http://localhost:8000/api/v1
```

Production

```
https://api.healthflow.ai/api/v1
```

---

# 3. API Principles

- RESTful
- JSON only
- Versioned
- Stateless
- Secure
- Predictable
- Well documented

---

# 4. Authentication

The MVP supports JWT authentication.

Future versions may support:

- Google OAuth
- Microsoft Entra ID
- Hospital SSO

Authorization Header

```
Authorization: Bearer <JWT_TOKEN>
```

---

# 5. Standard Response Format

Successful Response

```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {}
}
```

---

Error Response

```json
{
  "success": false,
  "message": "Dataset not found.",
  "errors": []
}
```

---

# 6. API Modules

The API is divided into the following modules.

| Module | Description |
|---------|-------------|
| Authentication | User login and session management |
| Datasets | Healthcare datasets |
| Metadata | DataHub metadata |
| Lineage | Dataset lineage |
| AI Agents | Multi-agent execution |
| ML Models | Machine learning assets |
| Reports | Generated reports |
| Alerts | Operational alerts |
| Health | Service health checks |

---

# 7. Authentication API

## Login

POST

```
/auth/login
```

Request

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

Response

```json
{
  "token": "jwt-token",
  "expiresIn": 3600
}
```

---

## Logout

POST

```
/auth/logout
```

---

## Current User

GET

```
/auth/me
```

---

# 8. Dataset API

## List Datasets

GET

```
/datasets
```

Query Parameters

| Parameter | Type |
|-----------|------|
| page | integer |
| size | integer |
| search | string |

---

## Dataset Details

GET

```
/datasets/{datasetId}
```

---

## Dataset Metadata

GET

```
/datasets/{datasetId}/metadata
```

---

## Dataset Lineage

GET

```
/datasets/{datasetId}/lineage
```

---

# 9. Metadata API

## Search Metadata

GET

```
/metadata/search
```

---

## Retrieve Metadata

GET

```
/metadata/{id}
```

---

## Refresh Metadata

POST

```
/metadata/refresh
```

---

# 10. Schema API

## Compare Schemas

POST

```
/schemas/compare
```

Request

```json
{
  "datasetId": "dataset-id"
}
```

---

Response

```json
{
  "changes": [
    {
      "type": "Removed Column",
      "column": "blood_pressure"
    }
  ]
}
```

---

# 11. Lineage API

## Retrieve Lineage

GET

```
/lineage/{datasetId}
```

---

## Downstream Assets

GET

```
/lineage/{datasetId}/downstream
```

---

## Upstream Assets

GET

```
/lineage/{datasetId}/upstream
```

---

# 12. AI Agent API

## Execute AI Analysis

POST

```
/agents/analyze
```

Request

```json
{
  "datasetId": "dataset-id"
}
```

---

Response

```json
{
  "status": "completed",
  "risk": "High"
}
```

---

## Retrieve AI Report

GET

```
/agents/report/{reportId}
```

---

## AI Recommendations

GET

```
/agents/recommendations/{datasetId}
```

---

# 13. ML Model API

## List Models

GET

```
/models
```

---

## Model Details

GET

```
/models/{modelId}
```

---

## Impact Assessment

GET

```
/models/{modelId}/impact
```

---

# 14. Alerts API

## List Alerts

GET

```
/alerts
```

---

## Alert Details

GET

```
/alerts/{alertId}
```

---

## Resolve Alert

POST

```
/alerts/{alertId}/resolve
```

---

# 15. Reports API

## Generate Report

POST

```
/reports
```

---

## Retrieve Report

GET

```
/reports/{reportId}
```

---

## Download Report

GET

```
/reports/{reportId}/download
```

---

# 16. Dashboard API

## Dashboard Summary

GET

```
/dashboard/summary
```

---

## Dashboard Statistics

GET

```
/dashboard/statistics
```

---

## Recent Activity

GET

```
/dashboard/activity
```

---

# 17. Health Check API

## API Health

GET

```
/health
```

Response

```json
{
  "status": "healthy"
}
```

---

## Readiness Check

GET

```
/health/ready
```

---

## Liveness Check

GET

```
/health/live
```

---

# 18. Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

---

# 19. Validation Rules

Every endpoint must validate:

- Required fields
- Data types
- UUID formats
- Request size
- Authentication
- Authorization

---

# 20. Logging

Every request should generate:

- Request ID
- Timestamp
- User ID (if authenticated)
- Endpoint
- Response Time
- Status Code

---

# 21. Security

- HTTPS only
- JWT Authentication
- Environment Variables
- Input Validation
- SQL Injection Protection
- XSS Protection
- CORS Configuration
- Rate Limiting

---

# 22. API Documentation

FastAPI automatically generates:

- Swagger UI

```
/docs
```

- ReDoc

```
/redoc
```

These interfaces should remain enabled during development and may be disabled or protected in production.

---

# 23. Future API Enhancements

Future versions may include:

- WebSocket support for real-time alerts
- GraphQL endpoint
- Bulk metadata operations
- Batch AI analysis
- FHIR integration
- HL7 integration
- External webhook support

---

# 24. API Design Principles

HealthFlow AI APIs must always:

- Be predictable
- Be versioned
- Return meaningful errors
- Use consistent response formats
- Never expose internal database models
- Follow REST best practices