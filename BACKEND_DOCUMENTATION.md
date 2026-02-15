# Smart Attendance System - Admin Portal

A professional, enterprise-grade attendance management system built with Next.js. This platform allows admins to manage students, classes, subjects, and attendance records online with comprehensive CRUD operations.

## 🎯 Features

### ✅ Core Features
- **Admin Authentication**: Secure JWT-based authentication system
- **Student Management**: Complete CRUD operations for students
- **Class Management**: Manage classes and sections
- **Subject Management**: Subject management for each class
- **Attendance Tracking**: Mark and manage attendance records
- **Attendance Reports**: Generate attendance reports for students and classes
- **Pagination & Filtering**: Efficient data handling with pagination support

### 🔐 Security Features
- JWT Token-based authentication
- Password hashing with bcryptjs
- Protected API routes with middleware
- Input validation and sanitization
- CORS-enabled API

### 📊 Architecture
- **Frontend**: Next.js 16 with React 19
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: bcryptjs

## 📁 Project Structure

```
smart-attendance-frontend/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── students/      # Student CRUD endpoints
│   │   │   ├── classes/       # Class CRUD endpoints
│   │   │   ├── subjects/      # Subject CRUD endpoints
│   │   │   └── attendance/    # Attendance CRUD & reports
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── login/            # Login page
│   │   ├── register/         # Admin registration
│   │   └── layout.js         # Root layout
│   ├── components/           # Reusable React components
│   ├── config/              # Configuration files
│   ├── constants/           # Application constants
│   ├── lib/                 # Utility functions
│   │   ├── apiClient.js    # API client with auth
│   │   ├── jwt.js          # JWT utilities
│   │   ├── password.js     # Password utilities
│   │   ├── validation.js   # Validation utilities
│   │   └── apiResponse.js  # API response formatter
│   ├── middleware/          # Custom middleware
│   ├── models/             # Mongoose schemas
│   ├── services/           # Business logic layer
│   └── validators/         # Request validators
├── public/                 # Static files
├── .env.local.example     # Environment variables template
├── package.json           # Dependencies
├── next.config.mjs        # Next.js configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB database (local or cloud)
- Git

### 1. Clone the Repository
```bash
cd smart-attendance-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy `.env.local.example` to `.env.local` and configure:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/schoolmanagement

# JWT Secret (Change in production!)
JWT_SECRET_KEY=your-super-secret-key-change-in-production

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

### 4. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

## 📚 API Endpoints

### Authentication
```
POST   /api/auth/register    # Register new admin
POST   /api/auth/login       # Admin login
GET    /api/auth/me          # Get current admin (protected)
```

### Students
```
GET    /api/students              # List all students (paginated)
POST   /api/students              # Create new student
GET    /api/students/[id]         # Get student details
PATCH  /api/students/[id]         # Update student
DELETE /api/students/[id]         # Delete student
```

### Classes
```
GET    /api/classes               # List all classes (paginated)
POST   /api/classes               # Create new class
GET    /api/classes/[id]          # Get class details
PATCH  /api/classes/[id]          # Update class
DELETE /api/classes/[id]          # Delete class
```

### Subjects
```
GET    /api/subjects              # List all subjects (paginated)
POST   /api/subjects              # Create new subject
GET    /api/subjects/[id]         # Get subject details
PATCH  /api/subjects/[id]         # Update subject
DELETE /api/subjects/[id]         # Delete subject
```

### Attendance
```
GET    /api/attendance                      # List all attendance records
POST   /api/attendance                      # Mark attendance
GET    /api/attendance/[id]                 # Get attendance details
PATCH  /api/attendance/[id]                 # Update attendance
DELETE /api/attendance/[id]                 # Delete attendance
GET    /api/attendance/report/student/[id]  # Student attendance report
GET    /api/attendance/report/class/[id]    # Class attendance report
```

## 🔌 Query Parameters

### Pagination
```
page=1        # Page number (default: 1)
limit=10      # Items per page (default: 10, max: 100)
```

### Filtering Examples
```
# Students
GET /api/students?classId=xxx&search=name&isActive=true

# Classes
GET /api/classes?academicYear=2024&search=9A

# Subjects
GET /api/subjects?classId=xxx&search=Math

# Attendance
GET /api/attendance?classId=xxx&startDate=2024-01-01&endDate=2024-12-31
```

## 📝 Request/Response Examples

### Login Request
```json
POST /api/auth/login
{
  "email": "admin@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "admin": {
      "id": "xxx",
      "name": "Admin Name",
      "email": "admin@example.com",
      "role": "ADMIN"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Create Student Request
```json
POST /api/students
Authorization: Bearer {token}

{
  "name": "John Doe",
  "rollNumber": "A001",
  "classId": "xxx",
  "email": "john@example.com",
  "phone": "9876543210",
  "isActive": true
}

Response:
{
  "success": true,
  "statusCode": 201,
  "message": "Student created successfully",
  "data": { ... }
}
```

### Mark Attendance Request
```json
POST /api/attendance
Authorization: Bearer {token}

{
  "classId": "xxx",
  "date": "2024-01-15",
  "subjectId": "xxx",
  "records": [
    {
      "studentId": "yyy",
      "status": "PRESENT"
    },
    {
      "studentId": "zzz",
      "status": "ABSENT"
    }
  ]
}
```

## 🛡️ Authentication

All protected endpoints require JWT token in the Authorization header:

```
Authorization: Bearer {token}
```

The token is obtained from the login endpoint and should be stored in localStorage on the client.

## ✔️ Validation Rules

### Student
- `name`: 2-100 characters, required
- `rollNumber`: Alphanumeric, required, unique per class
- `classId`: Valid MongoDB ObjectId, required
- `email`: Valid email format (optional)
- `phone`: 10 digits (optional)

### Class
- `name`: Required
- `academicYear`: Required (e.g., "2024-2025")
- `section`: Optional (e.g., "A", "B", "C")

### Subject
- `name`: Required
- `classId`: Valid MongoDB ObjectId, required

### Attendance
- `classId`: Valid MongoDB ObjectId, required
- `date`: Valid date, required
- `records`: Array with at least 1 record, required
  - `studentId`: Valid MongoDB ObjectId
  - `status`: One of [PRESENT, ABSENT, LATE, LEAVE]

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🧪 Testing API Endpoints

Use tools like Postman, Insomnia, or cURL:

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'

# Get Students (with token)
curl -X GET "http://localhost:3000/api/students?page=1&limit=10" \
  -H "Authorization: Bearer {token}"
```

## 📋 Best Practices Used

✅ **Code Organization**
- Separation of concerns (routes, services, middleware)
- Reusable utilities and helpers
- Constants for magic values

✅ **Security**
- JWT-based authentication
- Password hashing with bcryptjs
- Protected API routes
- Input validation
- Error handling with proper status codes

✅ **Performance**
- Database indexing
- Pagination support
- Query optimization with select()
- Efficient middleware

✅ **Maintainability**
- Clear folder structure
- Descriptive naming conventions
- Comprehensive documentation
- Type-safe API responses

✅ **Error Handling**
- Consistent error response format
- Validation error messages
- Proper HTTP status codes
- Detailed error logging

## 🔧 Configuration

### Environment Variables
```env
MONGODB_URI          # MongoDB connection string
JWT_SECRET_KEY       # JWT signing secret
NEXT_PUBLIC_API_URL  # Frontend API URL
NODE_ENV            # development/production
```

### Database Connection
The database connection is cached globally in `src/config/db.js` to prevent connection pool exhaustion in serverless environments.

## 🐛 Troubleshooting

### MongoDB Connection Error
- Verify MongoDB URI is correct
- Check MongoDB service is running
- Ensure IP whitelist includes your IP (for cloud MongoDB)

### Token Expired
- Clear localStorage and login again
- Check JWT_SECRET_KEY is same across restarts

### CORS Issues
- Ensure frontend and backend are on same origin or properly configured
- Check headers in API requests

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [JWT Introduction](https://jwt.io/introduction)
- [Mongoose Documentation](https://mongoosejs.com)

## 📄 License

This project is a school management system for educational purposes.

## 👨‍💻 Development Tips

1. **Use API Client**: Import from `@/lib/apiClient` for consistent API calls
2. **Error Handling**: Always catch and handle errors in try-catch blocks
3. **Validation**: Use validators from `@/validators` before API calls
4. **Authentication**: Use `withAuth` middleware for protected routes
5. **Logging**: Check browser console and server logs for debugging

## 🚀 Next Steps

1. Setup MongoDB database
2. Copy and configure `.env.local`
3. Install dependencies: `npm install`
4. Run development server: `npm run dev`
5. Login with admin credentials
6. Start managing attendance!

---

Built with ❤️ for efficient school attendance management
