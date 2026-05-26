# Quiz Master

A full-stack quiz platform built with React + Vite for the admin and student experiences, and an Express + MongoDB backend for quiz data, user activity, and result storage.

## Project overview

Quiz Master combines three separate apps:

- **admin**: an admin dashboard for creating and managing quizzes
- **frontend**: the student-facing quiz experience with timed quizzes, progress saving, and result history
- **backend**: the API and database layer that powers both apps

The platform uses **Clerk** for authentication and **MongoDB** for persistence.

## What each app does

### Admin app

Location: `admin/`

Features:

- Home page with a branded landing area and navigation
- Protected dashboard for uploading quizzes
- CSV-based quiz creation flow
- Quiz preview before saving
- Quiz listing page with search and level filtering
- Delete quiz support
- Admin stats panel showing registered users, logged-in users, and login rate

Key files:

- `admin/src/App.jsx`
- `admin/src/pages/Home.jsx`
- `admin/src/pages/DashboardPage.jsx`
- `admin/src/pages/ListPage.jsx`
- `admin/src/components/Dashboard.jsx`
- `admin/src/components/List.jsx`
- `admin/src/services/api/api.js`

### Frontend app

Location: `frontend/`

Features:

- Student-facing home page with a responsive sidebar navigation
- Technology and level selection
- Timed quizzes with auto-submit on time expiry
- Per-question answer selection
- Progress saved in `localStorage` so users can resume
- Review mode after submission
- Restart support
- Result history page showing saved quiz attempts

Key files:

- `frontend/src/App.jsx`
- `frontend/src/pages/Home.jsx`
- `frontend/src/pages/MyResultPage.jsx`
- `frontend/src/components/Sidebar.jsx`
- `frontend/src/components/MyResult.jsx`
- `frontend/src/services/api/api.js`

### Backend app

Location: `backend/`

Features:

- Express server with CORS and Clerk middleware
- MongoDB connection helper
- Quiz CRUD API
- Result save and fetch API
- Admin stats API
- Clerk webhook endpoint for user/session events
- Role-based admin middleware

Key files:

- `backend/server.js`
- `backend/routes/admin.js`
- `backend/routes/result.js`
- `backend/routes/user.js`
- `backend/controllers/adminController.js`
- `backend/controllers/resultController.js`
- `backend/controllers/userController.js`
- `backend/controllers/webhook.js`
- `backend/middleware/auth.js`
- `backend/model/Quiz.js`
- `backend/model/Result.js`
- `backend/model/User.js`

## Data model

### Quiz

Stored in `Quiz` collection.

Fields:

- `technology`
- `level`
- `timeLimit`
- `questions`
- `totalQuestions`
- `createdBy`

Each question contains:

- `question`
- `options`
- `answerKey`

### Result

Stored in `Result` collection.

Fields:

- `userId`
- `technology`
- `level`
- `totalQuestions`
- `correct`
- `wrong`
- `timeTaken`
- `startDate`

### User

Stored in `User` collection.

Fields:

- `clerkId`
- `fullName`
- `email`
- `role`
- `isLoggedIn`

## API surface

### Admin routes

- `POST /api/admin/upload-quiz`
  - Uploads or updates a quiz
  - Requires authenticated admin access
- `GET /api/admin/stats`
  - Returns total users, logged-in users, and login percentage
- `GET /api/admin/quizzes`
  - Returns all quizzes
- `DELETE /api/admin/quiz/:id`
  - Deletes a quiz
  - Requires authenticated admin access

### Result routes

- `POST /api/result/save-result`
  - Saves a quiz attempt for the signed-in user
- `GET /api/result/my-result`
  - Fetches all saved results for the signed-in user

### User / webhook routes

- `POST /api/users/webhook/clerk`
  - Clerk webhook endpoint for user creation and session events

## Authentication and authorization

- **Clerk** is used for authentication on both React apps.
- The backend middleware applies Clerk auth globally.
- Admin-only routes are protected using the `isAdmin` middleware.
- User details are synced from Clerk using the webhook endpoint.

## Environment variables

The backend reads the following environment variables:

- `PORT`
- `MONGODB_URL`
- `CLERK_SECRET_KEY`
- `CLERK_PUBLISHABLE_KEY`
- `CLERK_WEBHOOK_SECRET`

A local `.env` file is expected in `backend/`.

> The backend currently uses a deployed API URL in the frontend and admin clients. If you are running locally, update the base URL in the client API files before testing local endpoints.

## Setup and run locally

### 1. Install dependencies

From the root:

```bash
cd backend
npm install

cd ../admin
npm install

cd ../frontend
npm install
```

### 2. Configure environment

Create `backend/.env` with the required variables.

### 3. Run the backend

```bash
cd backend
npm start
```

The server starts using `nodemon` and listens on the configured `PORT`.

### 4. Run the admin app

```bash
cd admin
npm run dev
```

### 5. Run the student app

```bash
cd frontend
npm run dev
```

## Build commands

### Admin

```bash
cd admin
npm run build
```

### Frontend

```bash
cd frontend
npm run build
```

## Frontend behavior notes

- Quiz progress is persisted in `localStorage` using a `quizMasterProgress` key.
- The student UI supports timer-based quiz submission, auto-submit, and review mode.
- Result history is fetched from the backend and displayed with summary cards.

## Admin behavior notes

- Quiz upload accepts CSV input.
- CSV parsing supports question text, four options, and answer values in `A/B/C/D` or numeric forms.
- Admin can preview all uploaded questions before creating the quiz.
- List view supports search by technology and filtering by difficulty level.

## Current implementation considerations

- The admin and frontend apps currently point to a deployed backend URL instead of a local one.
- The backend uses `clerkMiddleware()` globally, so all API routes participate in Clerk auth handling.
- The webhook endpoint is critical for syncing user login/logout state into MongoDB.
- The current quiz upload route uses `findOneAndUpdate(..., upsert: true)` which makes uploads idempotent per technology and level.

## Suggested next improvements

- Add a dedicated local environment configuration for the admin and frontend API base URLs.
- Add explicit README instructions for Clerk webhook setup.
- Add automated tests for the backend controllers and CSV parser.
- Improve error handling and user feedback across the admin and frontend apps.
- Consider extracting shared UI styles and API logic into reusable packages.

## Repository structure

```text
quiz-master/
├── admin/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── package.json
│   └── README.md
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── model/
│   ├── routes/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── package.json
│   └── README.md
└── README.md
```
