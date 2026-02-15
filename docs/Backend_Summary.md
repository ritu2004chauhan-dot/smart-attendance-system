# Backend Summary

This file summarizes how the backend of the Smart Attendance system works and the common admin workflow.

## High-level Architecture

- Next.js App Router API routes under `src/app/api/*`.
- Service layer in `src/services/*` implements business logic (AdminService, ClassService, SubjectService, StudentService, AttendanceService).
- Mongoose models under `src/models/*` for Admin, Class, Subject, Student, Attendance, AttendanceLog.
- DB connection handled by `src/config/db.js` with connection caching for serverless.
- Authentication: JWT-based (utils in `src/lib/jwt.js`), password hashing with bcrypt (`src/lib/password.js`).
- Standardized responses with `src/lib/apiResponse.js`.
- Input validators in `src/validators/index.js`.
- Middleware: `withAuth` and `withErrorHandler` in `src/middleware/`.

## Typical Admin Flow (step-by-step)

1. Admin registers / logs in
   - POST `/api/auth/login` (email, password)
   - Backend: `AdminService.login()` validates credentials, returns token.
   - Frontend stores `token` and uses it for subsequent requests.

2. Create a Class
   - POST `/api/classes` with `{ name, section, academicYear }` and Authorization header
   - Backend: `ClassService.createClass()` creates `Class` document and returns created record.

3. Create Subject for a Class
   - POST `/api/subjects` with `{ name, classId }`
   - Backend: `SubjectService.createSubject()` validates `classId` and creates subject with `classId` reference.

4. Add Students to a Class
   - POST `/api/students` with `{ name, rollNumber, classId, email?, phone? }`
   - Backend: `StudentService.createStudent()` validates unique rollNumber per class and saves student.

5. Mark Attendance (per class, per date)
   - POST `/api/attendance` with `{ classId, date, subjectId?, records:[ { studentId, status } ], method }`
   - Backend: `AttendanceService.markAttendance()` prevents duplicates for same class+date, saves attendance and populates related refs.

6. Reports and Statistics
   - GET `/api/attendance` with query filters (classId, startDate, endDate)
   - GET `/api/attendance/report` or student/class report endpoints
   - Backend: `AttendanceService` computes statistics (present/absent/late/leave) and returns structured data.

## Important Notes / Caveats

- Responses are standardized via `ApiResponse` (success / data / pagination / error). Frontend should read `res.data`.
- IDs are MongoDB `_id`; frontend should handle both `_id` and `id` if necessary.
- Deleting a `Class` currently does a direct deletion; no automatic cascade to `students` or `subjects`. Add cascade or checks if required.
- Ensure `.env.local` has `MONGODB_URI` and `JWT_SECRET_KEY` set before running.
- `withAuth` middleware verifies JWT and attaches `req.admin` to the handler.

## Quick list of key files

- `src/app/api/auth/*` - auth endpoints
- `src/app/api/classes/*` - class endpoints
- `src/app/api/subjects/*` - subject endpoints
- `src/app/api/students/*` - student endpoints
- `src/app/api/attendance/*` - attendance endpoints and reports
- `src/services/*` - business logic
- `src/models/*` - mongoose models
- `src/lib/*` - jwt, password, apiClient (frontend), apiResponse
- `src/middleware/*` - auth and error handling

---

File created and committed to `backend` branch.
