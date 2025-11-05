# System Design Documentation

## Overview

The FileSure Referral & Credit System is designed as a scalable, secure, and maintainable full-stack application that handles user referrals and credit management for a digital product platform.

## Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│   Frontend      │    │   Backend       │    │   Database      │
│   (Next.js)     │◄──►│   (Express.js)  │◄──►│   (MongoDB)     │
│                 │    │                 │    │                 │
│ - React Pages   │    │ - REST APIs     │    │ - Users         │
│ - Zustand Store │    │ - JWT Auth      │    │ - Purchases     │
│ - Tailwind CSS  │    │ - Validation    │    │ - Referrals     │
│ - Framer Motion │    │ - Middleware    │    │                 │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Data Flow Diagram

### User Registration Flow
```
User Input → Frontend Validation → API Request → Backend Validation → 
Password Hashing → Generate Referral Code → Check Referral Code → 
Create User → Create Referral Relationship → Return JWT Token
```

### Purchase & Credit Flow
```
Purchase Request → Validate User → Check First Purchase → Create Purchase Record → 
Update User Credits → Update Referrer Credits → Update Referral Status → 
Return Purchase Confirmation
```

## Component Architecture

### Frontend Components
```
App Layout
├── Authentication Pages
│   ├── Login Page
│   └── Register Page
├── Dashboard
│   ├── Stats Cards
│   ├── Referral Link Section
│   ├── Purchase Form
│   └── Referrals Table
└── Shared Components
    ├── Loading Spinner
    └── Toast Notifications
```

### Backend Structure
```
Server
├── Routes
│   ├── Auth Routes (/api/auth)
│   └── User Routes (/api/user)
├── Controllers
│   ├── Auth Controller
│   └── User Controller
├── Models
│   ├── User Model
│   ├── Purchase Model
│   └── Referral Model
├── Middleware
│   ├── Authentication
│   └── Validation
└── Utils
    └── Auth Utilities
```

## Database Design

### Entity Relationship Diagram
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│    Users    │     │  Referrals  │     │  Purchases  │
├─────────────┤     ├─────────────┤     ├─────────────┤
│ _id (PK)    │◄────┤ referrerId  │     │ _id (PK)    │
│ email       │     │ referredId  │────►│ userId (FK) │
│ password    │     │ status      │     │ amount      │
│ referralCode│     │ creditsEarned│     │ productName │
│ referredBy  │     │ createdAt   │     │ isFirstPurch│
│ credits     │     │ convertedAt │     │ createdAt   │
│ createdAt   │     └─────────────┘     └─────────────┘
│ updatedAt   │
└─────────────┘
```

### Relationships
- **Users ↔ Referrals**: One-to-Many (One user can refer many users)
- **Users ↔ Purchases**: One-to-Many (One user can make many purchases)
- **Referrals**: Many-to-Many relationship between users (referrer and referred)

## Security Architecture

### Authentication Flow
```
1. User Login → Credentials Validation → Password Comparison → 
2. JWT Token Generation → Token Storage (Client) → 
3. Subsequent Requests → Token Verification → Route Access
```

### Security Measures
- **Password Security**: bcryptjs with 12 salt rounds
- **JWT Tokens**: 7-day expiration with secure secret
- **Input Validation**: express-validator for all inputs
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS**: Configured for specific frontend origin
- **Helmet.js**: Security headers for Express
- **Environment Variables**: Sensitive data in .env files

## API Design

### RESTful Endpoints
```
Authentication:
POST /api/auth/register - User registration
POST /api/auth/login    - User login

User Operations:
GET  /api/user/dashboard - Get dashboard data
POST /api/user/purchase  - Make a purchase

Utility:
GET  /api/health        - Health check
```

### Request/Response Format
```json
// Registration Request
{
  "email": "user@example.com",
  "password": "securepassword",
  "referralCode": "ABC123" // optional
}

// Registration Response
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "referralCode": "DEF456",
    "credits": 0
  }
}
```

## State Management

### Zustand Store Structure
```typescript
AuthStore {
  user: User | null,
  token: string | null,
  isLoading: boolean,
  login: (email, password) => Promise<void>,
  register: (email, password, referralCode?) => Promise<void>,
  logout: () => void
}
```

### State Persistence
- **Local Storage**: User data and JWT token
- **Session Management**: Automatic token refresh
- **Error Handling**: Automatic logout on token expiration

## Business Logic

### Referral Code Generation
```typescript
generateReferralCode(email: string): string {
  const randomString = Math.random().toString(36).substring(2, 8).toUpperCase();
  const emailPrefix = email.substring(0, 3).toUpperCase();
  return `${emailPrefix}${randomString}`;
}
```

### Credit Calculation Rules
1. **First Purchase Only**: Credits awarded only on first purchase
2. **Dual Credit**: Both referrer and referred user get 2 credits
3. **No Double Credit**: Prevents multiple credit awards for same referral
4. **Atomic Operations**: Uses database transactions for consistency

### Data Integrity Measures
- **Unique Constraints**: Email and referral codes are unique
- **Referral Validation**: Checks referral code exists before creating relationship
- **Purchase Validation**: Validates user ownership and prevents duplicate first purchases
- **Concurrent Safety**: MongoDB atomic operations prevent race conditions

## Performance Considerations

### Database Optimization
- **Indexes**: Created on frequently queried fields (email, referralCode, userId)
- **Aggregation**: Efficient queries for dashboard statistics
- **Connection Pooling**: MongoDB connection optimization

### Frontend Optimization
- **Code Splitting**: Next.js automatic code splitting
- **Image Optimization**: Next.js built-in image optimization
- **Caching**: Browser caching for static assets
- **Lazy Loading**: Components loaded on demand

## Scalability Design

### Horizontal Scaling
- **Stateless Backend**: JWT tokens enable stateless authentication
- **Database Sharding**: MongoDB supports horizontal scaling
- **Load Balancing**: Multiple backend instances can run simultaneously

### Vertical Scaling
- **Resource Optimization**: Efficient queries and minimal data transfer
- **Caching Strategy**: Redis can be added for session caching
- **CDN Integration**: Static assets can be served via CDN

## Error Handling

### Frontend Error Handling
```typescript
try {
  await api.post('/user/purchase', data);
  toast.success('Purchase successful!');
} catch (error) {
  const message = error.response?.data?.error || 'Purchase failed';
  toast.error(message);
}
```

### Backend Error Handling
```typescript
app.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(500).json({ error: 'Internal server error' });
});
```

## Monitoring & Logging

### Health Checks
- **API Health**: `/api/health` endpoint for service monitoring
- **Database Health**: MongoDB connection status
- **Application Metrics**: Response times and error rates

### Logging Strategy
- **Request Logging**: All API requests logged with timestamps
- **Error Logging**: Detailed error logs with stack traces
- **Business Logic Logging**: Referral and purchase events logged

## Deployment Architecture

### Production Environment
```
Internet → Load Balancer → Frontend (Vercel) → Backend (Render) → Database (MongoDB Atlas)
```

### Environment Configuration
- **Development**: Local MongoDB, local servers
- **Staging**: Cloud database, staging servers
- **Production**: Full cloud deployment with monitoring

## Testing Strategy

### Unit Testing
- **Backend**: Jest for API endpoints and business logic
- **Frontend**: React Testing Library for components

### Integration Testing
- **API Testing**: Postman/Newman for endpoint testing
- **End-to-End**: Cypress for full user flow testing

### Performance Testing
- **Load Testing**: Artillery.js for API load testing
- **Database Testing**: MongoDB performance monitoring

## Future Enhancements

### Technical Improvements
- **Microservices**: Split into user service, referral service, payment service
- **Event-Driven**: Implement event sourcing for referral events
- **Real-time**: WebSocket connections for live updates
- **Caching**: Redis for session and data caching

### Feature Enhancements
- **Analytics**: Advanced reporting and analytics dashboard
- **Notifications**: Email and push notification system
- **Mobile**: React Native mobile application
- **Admin Panel**: Administrative interface for system management

This system design provides a solid foundation for a scalable referral and credit system while maintaining security, performance, and maintainability standards.