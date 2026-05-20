# Smart Leads API

Base URL: `http://localhost:5000/api`

All lead routes require header:

```
Authorization: Bearer <token>
```

## Auth

### POST `/auth/register`

**Body**

```json
{
  "name": "Jane Cooper",
  "email": "jane@company.com",
  "password": "secret12"
}
```

**Response** `201`

```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "<jwt>",
  "user": { "id": "...", "name": "...", "email": "...", "role": "sales" }
}
```

### POST `/auth/login`

**Body**

```json
{
  "email": "jane@company.com",
  "password": "secret12"
}
```

**Response** `200` — same shape as register.

---

## Leads

### GET `/leads`

Query parameters (combinable):

| Param    | Type   | Description                          |
|----------|--------|--------------------------------------|
| `status` | string | `new`, `contacted`, `qualified`, `lost` |
| `source` | string | `website`, `instagram`, `referral`   |
| `q`      | string | Search name or email (case-insensitive) |
| `sort`   | string | `latest` (default) or `oldest`       |
| `page`   | number | Page number (default `1`)            |

Pagination: **10 items per page**.

**Response** `200`

```json
{
  "success": true,
  "data": [ { "_id": "...", "name": "...", "email": "...", "status": "new", "source": "website", "createdAt": "..." } ],
  "meta": { "page": 1, "limit": 10, "total": 42, "totalPages": 5 }
}
```

### GET `/leads/stats/summary`

**Response** `200`

```json
{
  "success": true,
  "data": {
    "totalLeads": 20,
    "newLeads": 5,
    "qualifiedLeads": 4,
    "contactedLeads": 6
  }
}
```

### GET `/leads/export/csv`

Same query params as list (no pagination). Returns `text/csv` file download.

### GET `/leads/:id`

**Response** `200`

```json
{
  "success": true,
  "data": { "_id": "...", "name": "...", ... }
}
```

### POST `/leads`

**Body**

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "new",
  "source": "instagram"
}
```

**Roles:** admin, sales

### PATCH `/leads/:id`

Partial update. Same fields as create (all optional).

**Roles:** admin, sales

### DELETE `/leads/:id`

**Roles:** admin only → `403` for sales users.

---

## Error format

```json
{
  "success": false,
  "message": "Human-readable message",
  "errors": []
}
```

| Code | Meaning        |
|------|----------------|
| 400  | Validation     |
| 401  | Unauthorized   |
| 403  | Forbidden (RBAC) |
| 404  | Not found      |
| 409  | Conflict       |
| 500  | Server error   |
