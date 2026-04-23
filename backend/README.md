# Spring Boot Backend - Setup Instructions

## Project Structure

This is the backend API built with Spring Boot, providing REST endpoints with JWT authentication and CORS support.

```
backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/nitin/jwt_react_demo/
│   │   │       ├── config/
│   │   │       │   ├── CorsConfig.java
│   │   │       │   └── SecurityConfig.java
│   │   │       ├── controller/
│   │   │       │   ├── AuthController.java
│   │   │       │   └── ProductController.java
│   │   │       ├── dto/
│   │   │       │   ├── AuthResponse.java
│   │   │       │   ├── LoginRequest.java
│   │   │       │   ├── RegisterRequest.java
│   │   │       │   └── ProductRequest.java
│   │   │       ├── model/
│   │   │       │   ├── Product.java
│   │   │       │   └── User.java
│   │   │       ├── repository/
│   │   │       │   ├── ProductRepository.java
│   │   │       │   └── UserRepository.java
│   │   │       ├── security/
│   │   │       │   ├── JwtAuthenticationFilter.java
│   │   │       │   └── JwtUtils.java
│   │   │       └── JwtReactDemoApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/ (empty, frontend served separately)
│   └── test/
│       └── java/com/nitin/jwt_react_demo/
│           └── JwtReactDemoApplicationTests.java
├── pom.xml
├── Dockerfile
├── .gitignore
└── README.md (this file)
```

## Setup Guide

### Prerequisites
- Java 17 or higher
- Maven 3.6 or higher

### Build & Run

#### 1. Install Dependencies
```bash
mvn clean install
```

#### 2. Run Application
```bash
mvn spring-boot:run
```

The server will start on **http://localhost:8080**

#### 3. Run Tests
```bash
mvn test
```

### Configuration

All configuration is in `src/main/resources/application.properties`:

```properties
# Server
server.port=8080

# JWT Configuration
jwt.secret=mySecretKeyForJWTGenerationAndVerificationProcessWithMinimumLength256BitsForHS256Algorithm
jwt.expiration=3600000  # 1 hour in milliseconds

# CORS Configuration
app.cors.allowed-origins=http://localhost:3000,http://localhost:8080

# Database (H2)
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.username=sa
spring.datasource.password=
```

### Database Access

#### H2 Console (Development)
- URL: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: (leave blank)

## API Reference

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "fullName": "John Doe"
}
```

**Response (201 Created)**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "email": "user@example.com",
  "message": "Registration successful",
  "success": true
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK)**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "email": "user@example.com",
  "message": "Login successful",
  "success": true
}
```

### Product Endpoints (Public)

#### Get All Products
```http
GET /api/products/public/all
```

**Response (200 OK)**:
```json
[
  {
    "id": 1,
    "name": "Product Name",
    "description": "Product Description",
    "price": 99.99,
    "quantity": 10
  }
]
```

#### Get Product by ID
```http
GET /api/products/public/{id}
```

### Product Endpoints (Protected - Requires JWT)

#### Create Product
```http
POST /api/products/create
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 49.99,
  "quantity": 5
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 2,
    "name": "New Product",
    "description": "Product description",
    "price": 49.99,
    "quantity": 5
  }
}
```

#### Update Product
```http
PUT /api/products/{id}
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "name": "Updated Product",
  "description": "Updated description",
  "price": 59.99,
  "quantity": 8
}
```

#### Delete Product
```http
DELETE /api/products/{id}
Authorization: Bearer <JWT_TOKEN>
```

## Security Features

- **JWT Token-based Authentication**: Stateless authentication with JWT
- **CORS Configuration**: Globally configured for `/api/**` endpoints
- **Password Encryption**: BCrypt password hashing
- **Filter-based Authorization**: Spring Security filter validates JWT on each request
- **Exception Handling**: Custom error responses with HTTP status codes

## Key Classes

### CorsConfig.java
Configures CORS globally for all `/api/**` endpoints. Allows requests from React frontend (localhost:3000, localhost:8080).

### SecurityConfig.java
Spring Security configuration with:
- Stateless session management
- JWT filter chain
- Password encoder (BCrypt)
- Protected endpoint authorization

### JwtUtils.java
JWT token operations:
- `generateToken(email)` - Create JWT token
- `getEmailFromToken(token)` - Extract email from token
- `validateToken(token)` - Verify token validity

### JwtAuthenticationFilter.java
Intercepts requests to:
- Extract JWT from Authorization header
- Validate token
- Set authentication context

## Dependencies

Key dependencies from pom.xml:
- **Spring Boot Starter Web**: REST API
- **Spring Boot Starter Security**: Authentication & authorization
- **Spring Boot Starter Data JPA**: ORM for database
- **JJWT**: JWT token generation & validation
- **H2 Database**: In-memory development database
- **Lombok**: Reduce boilerplate code

## Docker

Build and run with Docker:

```bash
# Build Docker image
docker build -t jwt-react-backend .

# Run container
docker run -p 8080:8080 jwt-react-backend
```

## Environment Variables (Docker)

```bash
SPRING_PROFILES_ACTIVE=prod
JWT_SECRET=your-secret-key
JWT_EXPIRATION=3600000
```

## Development Tips

### Hot Reload
With spring-boot-devtools, changes are auto-reloaded. Just rebuild the project after code changes.

### Debug Mode
```bash
mvn clean spring-boot:run -Dspring-boot.run.arguments="--debug"
```

## Troubleshooting

### Port 8080 Already in Use
```bash
lsof -ti:8080 | xargs kill -9
```

### JWT Token Verification Error
- Check JWT secret in `application.properties` matches token generation
- Verify Authorization header format: `Bearer <token>` (with space)
- Ensure token hasn't expired (default: 1 hour)

### CORS Issues
- Frontend URL must be in `app.cors.allowed-origins`
- Clear browser cache
- Check browser console for CORS error details

## Testing

### Manual Testing
Use curl or Postman:

```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"test123",
    "fullName":"Test User"
  }'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Create Product (with JWT)
curl -X POST http://localhost:8080/api/products/create \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test Product",
    "description":"A test product",
    "price":99.99,
    "quantity":10
  }'
```

## Production Checklist

- [ ] Update JWT secret to a secure random value
- [ ] Switch database from H2 to PostgreSQL/MySQL
- [ ] Enable HTTPS
- [ ] Configure proper CORS origins for production URLs
- [ ] Set up proper logging
- [ ] Add API rate limiting
- [ ] Implement refresh token mechanism
- [ ] Add input validation and sanitization
- [ ] Set up database backup strategy
- [ ] Implement audit logging

## License

MIT
