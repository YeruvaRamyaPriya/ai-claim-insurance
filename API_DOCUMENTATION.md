# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
**POST** `/auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890",
  "address": "123 Main St"
}
```

**Response:**
```json
{
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "jwt_token_here"
}
```

### Login
**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Profile
**GET** `/auth/profile`

**Headers:** Authorization required

---

## Claim Endpoints

### Create Claim
**POST** `/claims`

**Headers:** Authorization required

**Content-Type:** multipart/form-data

**Body:**
- claimType: string (auto/health/property/life)
- incidentDate: date
- description: string
- claimAmount: number
- documents: files (optional, max 5)

**Response:**
```json
{
  "_id": "...",
  "claimNumber": "CLM1234567890",
  "claimType": "auto",
  "status": "pending",
  "aiAnalysis": {
    "fraudScore": 25,
    "riskLevel": "low",
    "recommendations": "Claim appears legitimate...",
    "analyzedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get My Claims
**GET** `/claims/my-claims`

**Headers:** Authorization required

### Get Claim by ID
**GET** `/claims/:id`

**Headers:** Authorization required

### Get All Claims (Admin)
**GET** `/claims/all?status=pending&claimType=auto`

**Headers:** Authorization required (Admin only)

**Query Parameters:**
- status: string (optional)
- claimType: string (optional)

### Update Claim Status (Admin)
**PATCH** `/claims/:id/status`

**Headers:** Authorization required (Admin only)

**Body:**
```json
{
  "status": "approved",
  "approvedAmount": 5000,
  "adminNotes": "Claim approved after review"
}
```

### Get Statistics (Admin)
**GET** `/claims/stats`

**Headers:** Authorization required (Admin only)

**Response:**
```json
{
  "totalClaims": 100,
  "pendingClaims": 25,
  "approvedClaims": 60,
  "rejectedClaims": 15,
  "totalClaimAmount": 500000
}
```

---

## Error Responses

All endpoints may return:

**400 Bad Request**
```json
{
  "error": "Error message"
}
```

**401 Unauthorized**
```json
{
  "error": "Please authenticate"
}
```

**403 Forbidden**
```json
{
  "error": "Access denied. Admin only."
}
```

**404 Not Found**
```json
{
  "error": "Resource not found"
}
```

**500 Internal Server Error**
```json
{
  "error": "Something went wrong!"
}
```
