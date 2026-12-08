# MediSlot — Set B

A clinic appointment booking system built with React, Express, MongoDB, and Mongoose for ITUE301.

## Requirements

- Node.js 20 or newer and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Configure and run

1. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.
2. In a terminal, run:

   ```powershell
   cd backend
   npm install
   npm run seed
   npm start
   ```

   The API listens on `http://localhost:5000`. The seed command adds three doctors, including one unavailable doctor.
3. In another terminal, copy `frontend/.env.example` to `frontend/.env`, then run:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

   Open the Vite URL (normally `http://localhost:5173`). Set `VITE_API_URL` if the API is hosted elsewhere.
4. Register a patient in the app. To create a doctor account for the doctor-only route, register an account and change its `role` to `doctor` in MongoDB Compass. Do not send a role through the registration API; it always creates patients.

Never commit `.env` files. The corresponding `.env.example` files contain placeholders only.

## Features

- Patient registration and login with bcrypt password hashing and one-hour JWTs.
- Protected booking/history pages, role-protected doctor panel, and global authentication context.
- Doctor and appointment data stored in the `Doctor`, `User`, and `Appointment` MongoDB collections.
- Appointment fees are calculated by the server; video appointments cost 80% of the in-person fee.
- Server-side slot validation, cancellation, forward-only doctor status changes, and duplicate-slot prevention.
- A 60-second doctor-list cache and asynchronous reminder event listener.

## API

All routes use `/api/v1`.

| Method | Path | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET | `/doctors` | Public |
| PATCH | `/doctors/:id` | Doctor |
| POST | `/appointments` | Patient |
| GET | `/appointments/my` | Patient |
| PATCH | `/appointments/:id/cancel` | Owner |
| PATCH | `/appointments/:id/status` | Doctor |

Protected requests use `Authorization: Bearer <token>`. Errors are JSON with `success: false` and a message; duplicate appointments return 409. `GET /doctors` responds with `X-Cache: MISS` or `HIT`.

**Richardson Maturity Model: Level 2.** The API exposes resource-oriented URLs and uses HTTP methods and status codes to represent operations and outcomes. It does not expose hypermedia controls (HATEOAS), so it does not reach Level 3.

## Validation

Run the backend and frontend checks separately:

```powershell
cd backend
npm test
npm run build
```

```powershell
cd frontend
npm test
npm run build
```

The backend tests include fee calculation, UTC date validation, and forward-only appointment status rules.

## Lazy-load bundle evidence

`DoctorPanel` is loaded with `React.lazy` and `Suspense`. Run `npm run build` in `frontend` and verify that Vite outputs a separate `DoctorPanel` chunk. To capture the requested browser evidence, open DevTools Network, enable Slow 3G, visit a non-doctor route, then navigate to `/doctor` and capture the chunk request.

| Build | Main JavaScript bundle (bytes) |
|---|---:|
| Before lazy loading `DoctorPanel` | _Record from the pre-lazy Vite build_ |
| After lazy loading `DoctorPanel` | _Record from the final Vite build_ |

Save the build output and Network screenshot in the Set B report; do not treat these README instructions as screenshot evidence.

## Doctor cache response-time measurements

Measure each request against a running local API and record the `X-Cache` header and request duration. Clear the doctor cache between MISS samples (a doctor availability update does this); request again without invalidating it for the matching HIT sample. Values must come from actual runs.

| Sample | MISS (ms) | HIT (ms) |
|---|---:|---:|
| 1 | _Record_ | _Record_ |
| 2 | _Record_ | _Record_ |
| 3 | _Record_ | _Record_ |
| **Average** | _Record_ | _Record_ |

Interpretation: compare the two averages after collecting the six response times; cached reads avoid the MongoDB query and should generally be faster on this local setup.

## Scaling analysis

With three backend instances, each `node-cache` is private to one process, so instances can return stale or differently cached doctor data; use Redis or another shared cache with shared invalidation. An in-process `EventEmitter` only reaches listeners in the instance that handled the request, so publish reminders to a durable shared queue with worker consumers. A read-before-write slot check can race across instances; enforce a database-level unique constraint for active slots (the schema includes a partial unique index) and handle duplicate-key conflicts. Stateless app instances can then scale independently while shared infrastructure coordinates cache state, work, and booking consistency.

## Submission evidence

The requested PDF is `24DCS047_SetB_Report.pdf`. Capture genuine screenshots for the appointment cards and filters, successful booking and duplicate-slot 409, lazy-loaded bundle and Network request, cache headers, reminder/request log order, and saved MongoDB appointment document. The timing and bundle tables above should be filled from the final local runs before submission.
