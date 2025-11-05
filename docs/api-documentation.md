# API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-api-domain.com/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Endpoints

### Authentication Endpoints

#### Register User
**POST** `/auth/register`

Register a new user with optional referral code.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "referralCode": "ABC123" // optional
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "email": "user@example.com",
    "referralCode": "USE123ABC",
    "credits": 0
  }
}
```

**Error Responses:**
- `400` - Validation errors or user already exists
- `500` - Server error

---

#### Login User
**POST** `/auth/login`

Authenticate user and return JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "email": "user@example.com",
    "referralCode": "USE123ABC",
    "credits": 4
  }
}
```

**Error Responses:**
- `400` - Invalid credentials or validation errors
- `500` - Server error

---

### User Endpoints

#### Get Dashboard Data
**GET** `/user/dashboard`

Get user dashboard information including stats and referrals.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "email": "user@example.com",
    "referralCode": "USE123ABC",
    "credits": 4
  },
  "stats": {
    "totalReferred": 3,
    "convertedUsers": 2,
    "totalCreditsEarned": 4,
    "referralLink": "http://localhost:3000/register?r=USE123ABC"
  },
  "referrals": [
    {
      "id": "64f8a1b2c3d4e5f6a7b8c9d1",
      "referredUser": {
        "email": "referred@example.com"
      },
      "status": "converted",
      "creditsEarned": 2,
      "createdAt": "2023-09-06T10:30:00.000Z",
      "convertedAt": "2023-09-06T11:15:00.000Z"
    }
  ]
}
```

**Error Responses:**
- `401` - Unauthorized (invalid or missing token)
- `404` - User not found
- `500` - Server error

---

#### Make Purchase
**POST** `/user/purchase`

Process a purchase and handle credit rewards.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "amount": 29.99,
  "productName": "Premium Template Pack"
}
```

**Response (200):**
```json
{
  "purchase": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d2",
    "amount": 29.99,
    "productName": "Premium Template Pack",
    "isFirstPurchase": true
  },
  "creditsEarned": 2,
  "totalCredits": 6
}
```

**Error Responses:**
- `400` - Missing required fields or validation errors
- `401` - Unauthorized (invalid or missing token)
- `404` - User not found
- `500` - Server error

---

### Utility Endpoints

#### Health Check
**GET** `/health`

Check API health status.

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2023-09-06T12:00:00.000Z"
}
```

---

## Error Response Format

All error responses follow this format:

```json
{
  "error": "Error message description"
}
```

For validation errors:
```json
{
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "password",
      "message": "Password must be at least 6 characters"
    }
  ]
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors, business logic errors)
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (expired token)
- `404` - Not Found
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

## Rate Limiting

API requests are limited to:
- **100 requests per 15 minutes** per IP address
- Rate limit headers are included in responses:
  ```
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 95
  X-RateLimit-Reset: 1694001600
  ```

## Request/Response Examples

### Complete User Registration Flow

1. **Register with referral code:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "password": "securepass123",
    "referralCode": "USE123ABC"
  }'
```

2. **Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "password": "securepass123"
  }'
```

3. **Get dashboard:**
```bash
curl -X GET http://localhost:5000/api/user/dashboard \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

4. **Make purchase:**
```bash
curl -X POST http://localhost:5000/api/user/purchase \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 19.99,
    "productName": "Digital Course"
  }'
```

## Postman Collection

Import this collection into Postman for easy API testing:

```json
{
  "info": {
    "name": "FileSure Referral API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000/api"
    },
    {
      "key": "token",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\",\n  \"referralCode\": \"ABC123\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/auth/register",
              "host": ["{{baseUrl}}"],
              "path": ["auth", "register"]
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/auth/login",
              "host": ["{{baseUrl}}"],
              "path": ["auth", "login"]
            }
          }
        }
      ]
    },
    {
      "name": "User",
      "item": [
        {
          "name": "Dashboard",
          "request": {
            "method": "GET",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{token}}"
              }
            ],
            "url": {
              "raw": "{{baseUrl}}/user/dashboard",
              "host": ["{{baseUrl}}"],
              "path": ["user", "dashboard"]
            }
          }
        },
        {
          "name": "Purchase",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{token}}"
              },
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"amount\": 29.99,\n  \"productName\": \"Premium Template\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/user/purchase",
              "host": ["{{baseUrl}}"],
              "path": ["user", "purchase"]
            }
          }
        }
      ]
    }
  ]
}
```

## WebSocket Events (Future Enhancement)

For real-time updates, the following WebSocket events could be implemented:

```javascript
// Client subscribes to user-specific events
socket.emit('subscribe', { userId: 'user_id' });

// Server emits when referral converts
socket.emit('referral_converted', {
  referralId: 'referral_id',
  creditsEarned: 2,
  referredUser: 'user@example.com'
});

// Server emits when credits are updated
socket.emit('credits_updated', {
  newBalance: 8,
  change: +2,
  reason: 'referral_conversion'
});
```

This API documentation provides comprehensive information for integrating with the FileSure Referral System backend.