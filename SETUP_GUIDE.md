# Smart Attendance System - Complete Setup Guide

## 📋 Project Overview

This is a **professional, enterprise-grade Admin Quick Start Attendance Management System** built with Next.js and MongoDB. The project follows MNC-level best practices with a well-organized file structure, comprehensive backend API, and secure authentication.

### Key Highlights
✅ **Admin-Only Platform** - Secure authentication system with JWT
✅ **Full CRUD Operations** - Manage students, classes, subjects, attendance
✅ **Comprehensive Backend** - Built entirely in Next.js with API routes
✅ **Professional Architecture** - Service layer, middleware, validation, error handling
✅ **Well-Organized Structure** - Proper separation of concerns
✅ **MNC-Level Code Quality** - Clean, maintainable, and scalable

---

## 🚀 Quick Start

### Step 1: Prerequisites
```bash
# Required
- Node.js 18+
- npm or yarn
- MongoDB (local or cloud)
- Git
```

### Step 2: Clone & Install
```bash
cd smart-attendance-frontend
npm install
```

### Step 3: Environment Setup
```bash
# Copy environment template
cp .env.local.example .env.local

# Edit .env.local with your configuration
```

### Step 4: Configure MongoDB
Update `.env.local`:
```env
MONGODB_URI=mongodb://localhost:27017/schoolmanagement
# OR for MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/schoolmanagement
```

### Step 5: Set JWT Secret
```env
JWT_SECRET_KEY=your-super-secret-key-change-in-production
```

### Step 6: Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

---

## 📂 Complete Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.js          # Admin login endpoint
│   │   │   ├── register/route.js       # Admin registration
│   │   │   └── me/route.js             # Get admin profile
│   │   ├── students/
│   │   │   ├── route.js                # List & create students
│   │   │   └── [id]/route.js           # Get, update, delete student
│   │   ├── classes/
│   │   │   ├── route.js                # List & create classes
│   │   │   └── [id]/route.js           # Get, update, delete class
│   │   ├── subjects/
│   │   │   ├── route.js                # List & create subjects
│   │   │   └── [id]/route.js           # Get, update, delete subject
│   │   └── attendance/
│   │       ├── route.js                # List & mark attendance
│   │       ├── [id]/route.js           # Get, update, delete attendance
│   │       └── report/route.js         # Generate reports
│   ├── dashboard/
│   │   ├── page.js                     # Main dashboard
│   │   ├── students/page.js            # Students management UI
│   │   ├── classes/page.js             # Classes management UI
│   │   └── attendance/page.js          # Attendance tracking UI
│   ├── login/page.js                   # Login page
│   ├── register/page.js                # Registration page
│   ├── layout.js                       # Root layout
│   └── page.js                         # Home page
├── components/
│   ├── Navbar.jsx                      # Navigation component
│   ├── Sidebar.jsx                     # Sidebar navigation
│   └── ProtectedRoute.jsx              # Auth protection wrapper
├── config/
│   └── db.js                           # MongoDB connection
├── constants/
│   └── index.js                        # App constants & enums
├── lib/
│   ├── apiClient.js                    # API client with auth
│   ├── jwt.js                          # JWT utilities
│   ├── password.js                     # Password hashing
│   ├── validation.js                   # Input validation helpers
│   └── apiResponse.js                  # Standardized responses
├── middleware/
│   ├── auth.js                         # Authentication middleware
│   └── errorHandler.js                 # Error handling middleware
├── models/
│   ├── Admin.model.js                  # Admin schema
│   ├── Student.model.js                # Student schema
│   ├── Class.model.js                  # Class schema
│   ├── Subject.model.js                # Subject schema
│   ├── Attendance.model.js             # Attendance schema
│   └── AttendanceLog.model.js          # Attendance log schema
├── services/
│   ├── AdminService.js                 # Admin business logic
│   ├── StudentService.js               # Student business logic
│   ├── ClassService.js                 # Class business logic
│   ├── SubjectService.js               # Subject business logic
│   └── AttendanceService.js            # Attendance business logic
└── validators/
    └── index.js                        # Request validators

public/                                 # Static assets
.env.local.example                      # Environment template
package.json                            # Dependencies
next.config.mjs                        # Next.js config
tsconfig.json                          # TypeScript config (optional)
```

---

## 🔐 Authentication Flow

### 1. Admin Registration
```
POST /api/auth/register
{
  "name": "Admin Name",
  "email": "admin@example.com",
  "password": "password123"
}

Response: { token, admin }
```

### 2. Admin Login
```
POST /api/auth/login
{
  "email": "admin@example.com",
  "password": "password123"
}

Response: { token, admin }
```

### 3. Protected Routes
All protected endpoints require:
```
Authorization: Bearer {token}
```

### 4. Token Storage
```javascript
// Frontend stores in localStorage
localStorage.setItem("token", token);
localStorage.setItem("admin", JSON.stringify(admin));
```

---

## 📡 API Endpoints Summary

### Authentication (3 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| POST | `/api/auth/register` | Admin registration |
| GET | `/api/auth/me` | Get current admin profile |

### Students (5 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | List all students (paginated) |
| POST | `/api/students` | Create new student |
| GET | `/api/students/[id]` | Get student details |
| PATCH | `/api/students/[id]` | Update student |
| DELETE | `/api/students/[id]` | Delete student |

### Classes (5 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/classes` | List all classes |
| POST | `/api/classes` | Create new class |
| GET | `/api/classes/[id]` | Get class details |
| PATCH | `/api/classes/[id]` | Update class |
| DELETE | `/api/classes/[id]` | Delete class |

### Subjects (5 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/subjects` | List all subjects |
| POST | `/api/subjects` | Create new subject |
| GET | `/api/subjects/[id]` | Get subject details |
| PATCH | `/api/subjects/[id]` | Update subject |
| DELETE | `/api/subjects/[id]` | Delete subject |

### Attendance (7 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/attendance` | List attendance records |
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/attendance/[id]` | Get attendance details |
| PATCH | `/api/attendance/[id]` | Update attendance |
| DELETE | `/api/attendance/[id]` | Delete attendance |
| GET | `/api/attendance/report/student/[id]` | Student report |
| GET | `/api/attendance/report/class/[id]` | Class report |

**Total: 25 API Endpoints** ✅

---

## 🧪 Testing the APIs

### Using cURL

#### 1. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

#### 2. Get Students (with token)
```bash
curl -X GET "http://localhost:3000/api/students?page=1&limit=10" \
  -H "Authorization: Bearer {your_token_here}"
```

#### 3. Create Student
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "rollNumber": "A001",
    "classId": "{{classId}}",
    "email": "john@example.com"
  }'
```

### Using Postman
1. Import the environment variables
2. Set `{{base_url}}` = http://localhost:3000
3. Set `{{token}}` = returned from login
4. Use the collection for all endpoints

---

## 🏗️ Architecture Layers

### 1. **API Routes** (Controllers)
- Handle HTTP requests
- Validate input
- Call services
- Return formatted responses

**File Pattern:** `src/app/api/[resource]/route.js`

### 2. **Services** (Business Logic)
- Contain CRUD logic
- Database operations
- Data transformations
- Error handling

**File Pattern:** `src/services/[Resource]Service.js`

### 3. **Models** (Database)
- Mongoose schemas
- Data validation
- Indexes
- Relationships

**File Pattern:** `src/models/[Model].model.js`

### 4. **Middleware**
- Authentication (`withAuth`)
- Error handling (`withErrorHandler`)
- Composable and reusable

**File Pattern:** `src/middleware/*.js`

### 5. **Utilities**
- JWT token management
- Password hashing
- Validation helpers
- API response formatting

**File Pattern:** `src/lib/*.js`

---

## 🔒 Security Features

### 1. **JWT Authentication**
- Token generation on login
- Token verification on protected routes
- 7-day expiration
- Secure secret key management

### 2. **Password Security**
- bcryptjs hashing (salt rounds: 10)
- Passwords never stored in plain text
- Secure password comparison

### 3. **Input Validation**
- Email format validation
- Phone number validation
- Roll number validation
- MongoDB ObjectId validation

### 4. **Error Handling**
- Consistent error response format
- Detailed error messages
- Proper HTTP status codes
- Sensitive data not exposed

### 5. **Protected Routes**
- `withAuth` middleware on all admin endpoints
- Token verification
- Admin object injected to request
- Automatic redirect to login on expiry

---

## 📊 Data Models

### Admin
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "ADMIN",
  createdAt: Date,
  updatedAt: Date
}
```

### Student
```javascript
{
  name: String,
  rollNumber: String (unique per class),
  classId: ObjectId (references Class),
  email: String,
  phone: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Class
```javascript
{
  name: String,
  section: String,
  academicYear: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Subject
```javascript
{
  name: String,
  classId: ObjectId (references Class),
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance
```javascript
{
  classId: ObjectId,
  subjectId: ObjectId (optional),
  date: Date,
  takenBy: ObjectId (references Admin),
  records: [
    {
      studentId: ObjectId,
      status: "PRESENT|ABSENT|LATE|LEAVE"
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Production Deployment

### 1. Environment Variables
```env
NODE_ENV=production
JWT_SECRET_KEY=your-production-secret-key
MONGODB_URI=your-production-mongodb-uri
NEXT_PUBLIC_API_URL=https://yourdomain.com
```

### 2. Build
```bash
npm run build
```

### 3. Start
```bash
npm start
```

### 4. Deployment Options
- **Vercel** (Next.js recommended)
- **AWS Amplify**
- **Heroku**
- **Railway**
- **DigitalOcean App Platform**

---

## 📚 Best Practices Implemented

✅ **Code Organization**
- Separation of concerns
- Service layer for business logic
- Middleware for cross-cutting concerns

✅ **Error Handling**
- Try-catch blocks
- Custom error responses
- Detailed error messages

✅ **Database**
- Connection pooling
- Indexes for performance
- Data validation at schema level

✅ **Security**
- Input validation
- Password hashing
- JWT authentication
- Protected routes

✅ **Scalability**
- Stateless API design
- Pagination support
- Efficient querying
- Reusable components

---

## 🔧 Troubleshooting

### Issue: MongoDB Connection Failed
```
Solution:
1. Check MONGODB_URI format
2. Verify MongoDB service is running
3. Check IP whitelist (for cloud MongoDB)
4. Verify username/password
```

### Issue: Token Validation Error
```
Solution:
1. Check JWT_SECRET_KEY matches
2. Verify token hasn't expired
3. Check Authorization header format
4. Clear localStorage and re-login
```

### Issue: CORS Error
```
Solution:
1. Verify frontend and backend URLs match
2. Check headers in API requests
3. Use appropriate Content-Type headers
```

---

## 📝 Development Workflow

### Adding a New Feature
1. Create API route in `src/app/api/[resource]/`
2. Create Service in `src/services/`
3. Add Validator in `src/validators/`
4. Add Constants in `src/constants/`
5. Use middleware for auth/errors
6. Test with Postman/cURL
7. Update frontend components

### Code Quality Checks
```bash
npm run lint
```

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Mongoose Documentation](https://mongoosejs.com)
- [JWT Guide](https://jwt.io/introduction)
- [REST API Best Practices](https://restfulapi.net/)

---

## 📞 Support & Documentation

For detailed API documentation, see **BACKEND_DOCUMENTATION.md**

---

## 🎉 You're Ready!

1. ✅ Setup complete
2. ✅ Backend API built
3. ✅ Authentication system ready
4. ✅ Database configured
5. ✅ Frontend dashboard prepared

**Start managing attendance now!**

```bash
npm run dev
```

Navigate to http://localhost:3000 and login with your admin credentials.

---

**Built with ❤️ Following MNC Best Practices**
