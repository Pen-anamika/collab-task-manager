# 🧠 Collaborative Task Manager

A full-stack Collaborative Task Management Application built to demonstrate real-world backend architecture, authentication, authorization, and task lifecycle management.

This project was developed as part of a company assignment focusing on scalable APIs, secure access control, and clean frontend-backend integration.

## 🚀 Features

### 🔐 Authentication & Authorization
- User registration and login using JWT
- Secure protected routes
- Only task creators can update or delete their tasks

### 📝 Task Management
Create tasks with:
- Title
- Description
- Due date
- Priority
- Status
- Update task status (TODO, IN_PROGRESS, COMPLETED)
- Delete tasks with proper permission checks

### 🕒 Activity Tracking
Automatic activity logs for:
- Task creation
- Status updates
- Task deletion

- Activity history visible per task

### ⚡ Real-Time Updates
- Real-time task synchronization using Socket.IO
- UI updates instantly when tasks are modified

### ⚙ Optimized Frontend
- Uses React Query for caching and refetching
- Smooth UI updates without unnecessary reloads

## 🛠 Tech Stack

### Frontend
- React
- TypeScript
- Vite
- React Query
- Socket.IO Client

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Socket.IO

## 📁 Project Structure

```
collab-task-manager/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── repositories/
│   ├── middlewares/
│   ├── prisma/
│   └── index.ts
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── api/
│   └── main.tsx
```

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd collab-task-manager
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
DATABASE_URL=postgresql://<user>:<password>@localhost:5432/<database>
JWT_SECRET=your_jwt_secret
```

Run database migrations:

```bash
npx prisma migrate dev
npx prisma generate
```

Start backend server:

```bash
npm run dev
```

Backend runs on: `http://localhost:4000`

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 🔌 API Endpoints

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`

### Tasks
- POST `/api/tasks`
- GET `/api/tasks/my`
- PATCH `/api/tasks/:id/status`
- DELETE `/api/tasks/:id`

### Task Activity
- GET `/api/tasks/:id/activities`

## 🔐 Authorization Rules

Only the task creator can:
- Update task status
- Delete the task

Unauthorized requests return 403 Forbidden

## 🧪 Testing
- Tested using Postman
- Tested through frontend UI
- Real-time updates verified using multiple browser sessions

## 📌 Future Improvements
- Task assignment to other users
- Role-based access control
- Notifications
- Pagination & filtering
- UI enhancements

## ✅ Assignment Status
- ✔ Core functionality implemented
- ✔ Secure authentication & authorization
- ✔ Activity tracking implemented
- ✔ Real-time collaboration supported
- ✔ Clean and scalable backend architecture

## 🧠 Key Takeaway for Reviewers

This project demonstrates:
- Real-world REST API design
- Secure user authorization
- Database relationship handling
- Activity logging
- Real-time communication

## 🔐 Security Notes
- JWT tokens are generated dynamically at runtime
- No real credentials, tokens, or secrets are committed to this repository
- Environment variables are stored in `.env` and are excluded via `.gitignore`
