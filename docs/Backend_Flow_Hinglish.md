# Backend Flow (Hinglish)

Yeh file step-by-step batati hai ki backend kaise kaam karta hai jab ek admin system use karta hai. Simple Hinglish mein, har action ke saath backend mein kya hota hai woh explain kiya gaya hai.

---

## 1) Admin Login
- UI: Admin login page pe email + password dalega aur `Login` karega.
- API: `POST /api/auth/login` with `{ email, password }`.
- Backend: `AdminService.login()` password ko `bcrypt` se compare karta hai; agar sahi hua to `jwt` token generate karta hai (`7d` expiry).
- Response: `{ success: true, data: { admin, token } }`.
- Frontend: `localStorage.setItem('token', token)` karta hai.

---

## 2) Create Class
- UI: Admin form fill kare (name, section, academicYear) → submit.
- API: `POST /api/classes` (Authorization: Bearer token)
- Backend steps:
  1. `withAuth` middleware token verify karta hai.
  2. `validateClass()` input validate karta hai.
  3. `ClassService.createClass()` ek naya `Class` document create karta hai (Mongoose).
- DB: `classes` collection mein naya doc with `_id`.
- Response: created class object in `data`.

---

## 3) Add Subject to a Class
- UI: Class details -> Add subject (name) -> submit.
- API: `POST /api/subjects` body `{ name, classId }`.
- Backend:
  1. `withAuth` verify karega.
  2. Validate `classId` exists.
  3. `SubjectService.createSubject()` subject save karega with `classId` reference.
- DB: `subjects` collection with `classId` ObjectId.
- Response: created subject.

---

## 4) Add Student in a Class
- UI: Add student form (name, rollNumber, classId, email?, phone?)
- API: `POST /api/students`
- Backend:
  1. `withAuth` verify.
  2. `validateStudent()` (unique rollNumber per class check, email format, etc.)
  3. `StudentService.createStudent()` saves student referencing `classId`.
- DB: `students` collection with `classId` ref.
- Response: created student object.

---

## 5) Mark Attendance (per class per date)
- UI: Select class, date, choose status for each student (PRESENT / ABSENT / LATE / LEAVE) → Submit.
- API: `POST /api/attendance` body `{ classId, date, subjectId?, records: [{ studentId, status }], method }`.
- Backend:
  1. `withAuth` verify karega admin.
  2. Validate input via `validateAttendance()`.
  3. `AttendanceService.markAttendance()` pehle check karega agar same class aur date pe attendance already exist to avoid duplicates.
  4. Agar safe ho to `Attendance.create()` karega aur `populate()` se related fields attach karega.
- DB: `attendance` collection store karta hai record with `records[]` containing `studentId` + `status`.
- Response: saved attendance object.

---

## 6) Edit / Delete resources
- API: `PATCH /api/<resource>/:id` or `DELETE /api/<resource>/:id`.
- Backend: `withAuth` -> validators -> Service update/delete method (e.g., `ClassService.updateClass()`).
- Note: Currently `deleteClass()` directly deletes Class document; backend nahi karta cascade delete of students/subjects. Agar chaho toh backend mein check/cascade add kar sakte hain.

---

## 7) Get Lists & Pagination
- API examples: `GET /api/students?page=1&limit=20&classId=...`
- Backend: Service methods apply filters, `skip`/`limit`, `.populate()` references and return `ApiResponse.paginated(data, total, page, limit)`.

---

## 8) Reports
- APIs: `GET /api/attendance?classId=...&startDate=...&endDate=...` or `GET /api/attendance/report/student/:id`.
- Backend: `AttendanceService.getClassAttendanceReport()` and `getStudentAttendanceReport()` compute stats (present/absent/late/leave) and return structured results.

---

## 9) Error Handling & Security
- `withErrorHandler` wraps handlers and returns standardized error shape.
- `withAuth` extracts token with `getTokenFromHeaders()`, `verifyToken()` and attaches admin to `req`.
- Passwords hashed with bcrypt (10 salt rounds).
- API responses use `ApiResponse` helper: success/error/paginated.

---

## 10) Important Practical Tips (admin workflow)
- Pehle class create karo, uska `_id` leke phir subject aur students add karo.
- Frontend should use `res.data` (because backend returns `{ success, data }`).
- ID fields are `_id` (Mongo). Frontend use kare `(item._id || item.id)`.
- If you delete a class, students/subjects won't be auto-deleted. Handle manually if needed.

---

## Files to check (quick)
- `src/app/api/*` (routes)
- `src/services/*` (business logic)
- `src/models/*` (mongoose schemas)
- `src/middleware/*` (auth, error handler)
- `src/lib/*` (jwt, password, apiResponse)


---

*File created in `backend` branch.*
