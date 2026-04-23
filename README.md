# JWT React & Spring Boot - Quick Start Guide

A full-stack JWT authentication demo with React frontend and Spring Boot backend.

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- Maven 3.6+
- (Optional) Docker & Docker Compose

### Option 1: Run Locally

#### 1. Start Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs on: **http://localhost:8080**

#### 2. Start Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on: **http://localhost:3000** (automatically opens)

### Option 2: Run with Docker
```bash
docker-compose up --build
```
- Backend: http://localhost:8080
- Frontend: http://localhost:3000

## 📚 Project Structure

```
jwt-react-demo/
├── backend/           # Spring Boot REST API
│   └── src/main/java/com/nitin/jwt_react_demo/
│       ├── config/    # CORS & Security config
│       ├── controller/# REST endpoints
│       ├── security/  # JWT utilities
│       └── model/     # Entities & DTOs
│
├── frontend/          # React application
│   └── src/
│       ├── components/# Auth, Products, Header
│       ├── pages/    # Home, Dashboard
│       ├── services/ # API client & services
│       └── utils/    # Helpers & utilities
│
└── docker-compose.yml # Full-stack orchestration
```

## 🧪 Test Workflow

1. **Register** → Click "Register" tab, fill form, submit
2. **View Products** → See public products in table (no auth needed)
3. **Create Product** → Login, use "Create Product" form
4. **Check Auth** → Open DevTools (F12) → Network → See `Authorization: Bearer <token>` header
5. **Logout** → Click logout, try creating product → See 401 redirect

## 🔐 Key Features Implemented

| Feature | File |
|---------|------|
| **Public API (Point A)** | `frontend/src/components/Products/ProductList.js` |
| **Form Submission (Point B)** | `frontend/src/components/Auth/*.js`, `ProductForm.js` |
| **Protected API & JWT (Point C)** | `backend/src/main/java/.../security/JwtAuthenticationFilter.java` + `frontend/src/services/apiClient.js` |
| **CORS Configuration** | `backend/src/main/java/.../config/CorsConfig.java` |

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      # Register user
POST   /api/auth/login         # Login user
```

### Products (Public)
```
GET    /api/products/public/all/{id}    # View all/by ID (no auth)
```

### Products (Protected - Requires JWT)
```
POST   /api/products/create    # Create product
PUT    /api/products/{id}      # Update product
DELETE /api/products/{id}      # Delete product
```

## 🔒 Security Configuration

**Default JWT Settings** (application.properties):
```properties
jwt.secret=mySecretKeyForJWTGenerationAndVerificationProcessWithMinimumLength256BitsForHS256Algorithm
jwt.expiration=3600000  # 1 hour
```

**CORS Origins**:
```properties
app.cors.allowed-origins=http://localhost:3000,http://localhost:8080
```

## 📝 Environment Files

### Frontend (.env.example)
```
REACT_APP_API_URL=http://localhost:8080/api
```

## 🛠️ Development

### Backend
- **Framework**: Spring Boot 3.5.13
- **Auth**: Spring Security + JWT
- **Database**: H2 (in-memory)
- **Build**: Maven

### Frontend  
- **Framework**: React 18.2
- **Routing**: React Router 6
- **HTTP Client**: Axios
- **Styling**: CSS3

## 🐳 Docker

### Build & Run
```bash
docker-compose up --build
```

### Services
- **backend**: Spring Boot API (port 8080)
- **frontend**: React app (port 3000)
- **postgres**: PostgreSQL database (port 5432)

## 📖 Full Documentation

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for detailed architecture
See [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) for implementation details

## ❓ Troubleshooting

### CORS Error
- Check `REACT_APP_API_URL` matches backend port
- Clear browser cache and reload

### JWT Token Not Working
- Verify token stored in `localStorage.authToken`
- Check request header: `Authorization: Bearer <token>`
- Token expires after 1 hour by default

### Port Already in Use
Backend on 8080: `lsof -ti:8080 | xargs kill -9`
Frontend on 3000: `lsof -ti:3000 | xargs kill -9`

## 📝 License

MIT
