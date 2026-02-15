**Project Overview (Hinglish)**

Yeh document short aur clear Hindi-English (Hinglish) mein bata raha hai ki backend kaise kaam karta hai, frontend kaise kaam karta hai, aur beech mein kaha "lag" (mismatch) aa sakta hai — plus recommended fixes.

**Backend**
- **Framework & Location:** Next.js API routes use kiye gaye hain, sab APIs `src/app/api/` ke andar maujood hain. Dekho: [src/app/api](src/app/api)
- **Service Layer:** Business logic `src/services/` mein hai (AdminService, StudentService, ClassService, SubjectService, AttendanceService). Services DB queries aur validation handle karte hain.
- **Models / DB:** Mongoose models `src/models/` mein: Admin, Student, Class, Subject, Attendance. DB connection config: [src/config/db.js](src/config/db.js).
- **Auth:** JWT-based admin auth. Utilities: [src/lib/jwt.js](src/lib/jwt.js) aur password hashing: [src/lib/password.js](src/lib/password.js). Login/register flows: see [src/app/api/auth](src/app/api/auth).
- **Middleware:** `withAuth` aur error handler use ho rahe hain: [src/middleware/auth.js](src/middleware/auth.js), [src/middleware/errorHandler.js](src/middleware/errorHandler.js).
- **Response format:** APIs standardized responses use karte hain via `src/lib/apiResponse.js` — success / error / paginated structures.
- **Validation:** Input validators `src/validators/index.js` mein. Yeh ensure karega ki backend pe sahi data jaa raha hai.

How backend flow works (simple):
- Request -> API route -> middleware (auth/validation) -> Service -> Model(DB) -> ApiResponse -> Client

**Frontend**
- **Framework & Location:** Next.js app directory (`src/app`) aur components `src/components/`.
- **API Client:** Centralized client `src/lib/apiClient.js`. Yeh authorization header, JSON handling, aur `/api` prefixing ka kaam karta hai.
- **Pages / Components:** Login: [src/app/login/page.js](src/app/login/page.js). Dashboard pages: [src/app/dashboard](src/app/dashboard). Examples: classes page [src/app/dashboard/classes/page.js](src/app/dashboard/classes/page.js), subjects page [src/app/dashboard/subjects/page.js](src/app/dashboard/subjects/page.js).
- **Auth on Frontend:** Token localStorage mein save hota hai as `token` (aur admin object as `admin`). Protected routes component: [src/components/ProtectedRoute.jsx](src/components/ProtectedRoute.jsx) jo `/api/auth/me` call karke validate karta hai.
- **Client-side data flow:** UI action -> `apiClient` (get/post/patch/del) -> Next.js API (`/api/*`) -> backend service -> DB -> response -> UI updates.

**Common places jahan mismatch/lag ho sakta hai (Problems / "Lag")**
- **Response Shape mismatch:** Backend standardized response `ApiResponse` return karta hai (`{ success, data, message }`). Lekin kuch frontend components directly raw array expect ya raw object parse kar rahe hain. Result: UI `undefined` ya error.
  - Fix: Frontend sab jagah `apiClient` use kare aur `res.data` check kare; ya backend endpoints consistent `data` property bheje.
- **Relative URL vs absolute:** Kuch files pe direct external URL ya full host use hua tha (e.g., `http://localhost:5000/api/...`). Yeh same-origin assumption todta hai.
  - Fix: Frontend ko relative paths (`/api/...`) se `apiClient` ke through call karo. `src/lib/apiClient.js` already prefix karta hai agar relative diya.
- **ID field mismatch:** Backend uses `_id` (Mongo) while frontend kabhi `id` expect karta hai.
  - Fix: Frontend display logic use kare `(item._id || item.id)`; ya backend response normalize kare `id` field.
- **Dynamic params handling:** Pages like subjects need `classId` dynamic. Agar page server component ya routing mismatch ho to value `null` ho sakti hai.
  - Fix: Ensure those pages are client components (`"use client"`) and read `classId` from `useSearchParams()` or pass via props.
- **Auth header handling / 401 flows:** Agar frontend kisi jagah direct `fetch` use kar raha aur token missing/expired ho to redirect logic inconsistent ho sakti hai.
  - Fix: Use `apiClient` central error handling (it already clears token and redirects on 401).
- **Import path bugs:** Wrong relative imports (example: `../../../../lib/apiClient` vs `../../../lib/apiClient`) cause build errors.
  - Fix: Use correct relative imports or create index exports; run quick grep to fix all occurrences.
- **Server vs Client components:** Next.js app router mein agar aap server component se browser-only hooks (like `useEffect`, `localStorage`, `useSearchParams`) use karo to errors aayenge.
  - Fix: Mark page as `"use client"` when needed and keep data fetching patterns consistent.
- **Error shapes & messaging:** Backend returns `{ success:false, message, errors }` while frontend expects `.message` or `.errors` differently.
  - Fix: Standardize how errors are parsed in `apiClient` and in UI error displays.

**Quick checklist: kya change karna hai (recommended fixes)**
- **Standardize response usage:** Frontend always read `res.data` (use helper `parseData` where needed).
- **Centralize calls:** Replace all raw `fetch` with `src/lib/apiClient.js` functions (get/post/patch/del).
- **Normalize id usage:** Use `(item._id || item.id)` everywhere or map backend responses.
- **Dynamic params:** Use `useSearchParams()` for `classId` and ensure component marked `use client`.
- **Auth flow:** Ensure `ProtectedRoute.jsx` calls `/api/auth/me` and handles 401 by clearing `token`.
- **Fix import paths:** Do a repo search for `apiClient` imports and update relative paths.

**Short example: how to read subjects for a class (best practice)**
- Frontend (client page): use `useSearchParams()` to get `classId`.
- Call `get(`/subjects/class/${classId}`)` from `src/lib/apiClient.js`.
- Expect response: `res.data` (array). Use `res.data || []`.

**Conclusion (simple)**
- Backend strong and organized: services, middleware, models, validation, JWT.
- Frontend needs consistent integration: use `apiClient`, normalize fields (`_id`), dynamic params, and fix remaining raw fetches and import paths.

Agar chaho toh main ab:
- Repo ko scan kar ke sab frontend files jo direct `fetch` ya wrong `apiClient` import use kar rahe hain, automatically replace kar doon.
- Ya main step-by-step list de doon jise tum manually review kar sako.

Doc saved: `docs/Hinglish_Integration_Overview.md`

---

