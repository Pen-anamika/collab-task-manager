# 🚀 Collaborative Task Manager

A real-time collaborative task management application built with modern web technologies. Multiple users can create, update, and delete tasks simultaneously with instant synchronization across all connected clients.

## ✨ Features

### 🎯 Core Functionality
- **Create Tasks** - Add tasks with title, description, due date, priority, and status
- **Update Status** - Change task status (TODO, IN_PROGRESS, REVIEW, COMPLETED) in real-time
- **Delete Tasks** - Remove tasks with cascade delete for related activities
- **Activity Logging** - Track all changes with detailed activity history
- **Task Assignment** - Assign tasks to team members

### 🔄 Real-Time Features
- **Socket.io Integration** - Instant updates across all connected clients
- **Live Synchronization** - Changes reflect immediately for all users
- **Real-Time Notifications** - Get notified when others make changes
- **Collaborative Updates** - Multiple users working on tasks simultaneously

### 🔐 Security & Authorization
- **JWT Authentication** - Secure token-based authentication
- **Authorization Checks** - Only creators and assignees can modify tasks
- **Password Hashing** - Bcrypt for secure password storage
- **Protected Routes** - Frontend route protection for authenticated users

### 🎨 User Experience
- **Professional Grid Layout** - Responsive card-based interface
- **Loading States** - Visual feedback during operations
- **Error Handling** - Clear error messages for user guidance
- **Optimized Data Fetching** - React Query for caching and synchronization

## 🛠️ Tech Stack

### Backend
- **Node.js & Express** - Server framework
- **TypeScript** - Type-safe backend development
- **Prisma ORM** - Database management with migrations
- **PostgreSQL** - Relational database
- **Socket.io** - Real-time bidirectional communication
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client

## 📋 Prerequisites

- **Node.js** v20.18.0+
- **npm** v10.8.2+
- **PostgreSQL** database (local or remote)

## 🚀 Getting Started

### 1. Clone the Repository
```bash
cd /Users/anamika123/Documents/Ablespace/collab-task-manager
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file with your database URL
echo "DATABASE_URL=postgresql://user:password@localhost:5432/task_manager" > .env
echo "JWT_SECRET=your_secret_key_here" >> .env
echo "PORT=4000" >> .env

# Run migrations
npx prisma migrate dev

# Start the server
npx ts-node-dev src/index.ts
```

The backend will run on `http://localhost:4000`

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file if needed (optional)
# The frontend is configured to connect to http://localhost:4000

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📖 API Documentation

### Authentication Endpoints

**POST** `/api/auth/register`
- Register a new user
- Body: `{ email, password, name }`
- Returns: JWT token

**POST** `/api/auth/login`
- Login with credentials
- Body: `{ email, password }`
- Returns: JWT token

### Task Endpoints

All task endpoints require `Authorization: Bearer <token>` header

**POST** `/api/tasks`
- Create a new task
- Body: `{ title, description, dueDate, priority, status, assignedToId? }`
- Returns: Created task object

**GET** `/api/tasks/my`
- Get all tasks for the authenticated user
- Returns: Array of tasks

**PATCH** `/api/tasks/:id/status`
- Update task status
- Body: `{ status }`
- Allowed statuses: TODO, IN_PROGRESS, REVIEW, COMPLETED
- Returns: Updated task object

**DELETE** `/api/tasks/:id`
- Delete a task (creator only)
- Returns: Success message

**GET** `/api/tasks/:taskId/activities`
- Get activity history for a task
- Returns: Array of activity records

## 🔌 Socket.io Events

### Server Emits
- `task:created` - Emitted when a new task is created
- `task:updated` - Emitted when a task is updated
- `task:deleted` - Emitted when a task is deleted

### Client Listens
The frontend automatically listens for these events and refreshes the task list in real-time.

## 📁 Project Structure

```
collab-task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Route handlers
│   │   ├── middlewares/      # Express middlewares
│   │   ├── repositories/     # Data access layer
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── sockets/          # Socket.io configuration
│   │   └── utils/            # Utilities (Prisma client)
│   ├── prisma/               # Database schema and migrations
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/              # HTTP client (Axios)
    │   ├── auth/             # Authentication logic
    │   ├── components/       # Reusable components
    │   ├── pages/            # Page components
    │   ├── styles/           # CSS styles
    │   ├── App.tsx           # Main app component
    │   └── main.tsx          # Entry point
    └── package.json
```

## 🔑 Key Technologies Explained

### Prisma
- **Purpose**: ORM for type-safe database access
- **Benefits**: Migrations, auto-generated client, excellent TypeScript support
- **Used for**: User, Task, and TaskActivity models

### Socket.io
- **Purpose**: Real-time bidirectional communication
- **Benefits**: Instant updates without polling, automatic reconnection
- **Used for**: Broadcasting task changes to all connected clients

### React Query (@tanstack/react-query)
- **Purpose**: Data fetching and caching library
- **Benefits**: Automatic caching, background refetching, optimistic updates
- **Used for**: Efficient task list management and synchronization

### JWT Authentication
- **Purpose**: Stateless authentication
- **Benefits**: Scalable, works well with SPAs and APIs
- **Used for**: Securing API endpoints

## 🚦 Usage

### Creating a Task
1. Log in to the application
2. Fill in the task form with title, description, due date, priority, and status
3. Click "Create Task"
4. Task appears instantly for all connected users

### Updating Task Status
1. Select a new status from the dropdown in the task card
2. Status updates immediately across all clients
3. Activity log records the change

### Deleting a Task
1. Click the "Delete Task" button on a task card
2. Confirm the deletion
3. Task is removed for all users in real-time

### Viewing Activity History
1. Click "Show Activity" on any task card
2. View all changes made to the task with timestamps

## 🔒 Security Considerations

- ✅ JWT tokens stored securely in localStorage
- ✅ Password hashing with Bcrypt
- ✅ Authorization checks on all task operations
- ✅ CORS configured for cross-origin requests
- ✅ Protected routes on frontend
- ✅ Environment variables for sensitive data

## 🚀 Deployment

### Backend Deployment (e.g., Railway, Heroku)
```bash
# Set environment variables in your hosting platform
DATABASE_URL=your_production_db_url
JWT_SECRET=your_secret_key

# Deploy
npm start
```

### Frontend Deployment (e.g., Vercel, Netlify)
```bash
npm run build
# Upload dist folder to your hosting service
```

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@host:port/dbname
JWT_SECRET=your_secret_key
PORT=4000
```

### Frontend (.env.local) - Optional
```
VITE_API_URL=http://localhost:4000
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 4000 (macOS/Linux)
lsof -ti:4000 | xargs kill -9
```

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure database exists

### Socket.io Not Connecting
- Check CORS settings match frontend URL
- Verify both frontend and backend are running
- Check browser console for errors

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Socket.io Documentation](https://socket.io/docs/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 👥 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Happy Task Managing!

For questions or issues, please create an issue in the repository.

---

**Last Updated**: December 19, 2025
**Version**: 1.0.0
