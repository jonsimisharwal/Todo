# Full Stack Todo Application

A complete todo list application built with React and Node.js, featuring user authentication, CRUD operations, and error logging.

## 🚀 Features

### User Authentication
- User signup with email and password
- User login with JWT token generation
- Password reset functionality with token-based verification
- Protected routes requiring authentication

### Todo Management
- Create new todos with title and description
- View all todos in a clean dashboard
- Update existing todos
- Delete todos with confirmation
- Toggle todo completion status
- Real-time updates using React Query

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (MongoDB Atlas)
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router** - Navigation and routing
- **Zustand** - Global state management
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling

## 📁 Project Structure

```
todo-app-fullstack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── todoController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Todo.js
│   │   │   └── ErrorLog.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── todoRoutes.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── client.js
    │   ├── components/
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── TodoForm.jsx
    │   │   ├── TodoItem.jsx
    │   │   └── TodoList.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── ForgotPassword.jsx
    │   │   ├── Login.jsx
    │   │   ├── ResetPassword.jsx
    │   │   └── Signup.jsx
    │   ├── schemas/
    │   │   └── todoSchema.js
    │   ├── store/
    │   │   └── authStore.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── package.json
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier)
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in backend directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Create a database user with username and password
4. Whitelist your IP address (use 0.0.0.0/0 for development)
5. Get your connection string and add it to the `.env` file
6. Replace `<password>` with your database user password

## 🔐 Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - Token expiration time (e.g., 7d, 24h)
- `NODE_ENV` - Environment (development/production)

## 📡 API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Todo Routes (Protected)
- `GET /api/todos` - Get all todos for authenticated user
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `PATCH /api/todos/:id/toggle` - Toggle todo completion

## 🎯 Key Features Implementation

### JWT Authentication
- Tokens generated on signup/login
- Stored in localStorage via Zustand
- Automatically attached to requests via Axios interceptor
- Protected routes check for valid token
- Auto-logout on 401 errors

### Error Logging
- All backend errors logged to MongoDB
- Separate ErrorLog collection stores:
  - Error message and stack trace
  - API endpoint and HTTP method
  - Status code and timestamp
  - User ID (if available)

### Form Validation
- Frontend: React Hook Form with Zod schemas
- Backend: Mongoose schema validation
- Real-time error messages for users

### State Management
- Zustand for authentication state (token, user)
- React Query for server state (todos)
- Automatic refetching and cache invalidation

## 🔒 Security Features

- Passwords hashed using bcryptjs (10 salt rounds)
- JWT tokens for stateless authentication
- Protected API routes with middleware
- CORS enabled for cross-origin requests
- Password reset with time-limited tokens
- Input validation on both frontend and backend

## 📝 Assumptions

1. **Email Service**: Password reset tokens are returned in the API response instead of being sent via email (as no email service is configured)
2. **Token Storage**: JWT tokens stored in localStorage for persistence
3. **Development Mode**: CORS allows all origins for development
4. **MongoDB**: Using MongoDB Atlas free tier (M0 cluster)
5. **Password Requirements**: Minimum 6 characters
6. **Token Expiration**: JWT tokens valid for 7 days by default
7. **Reset Token Expiration**: Password reset tokens valid for 30 minutes

## 🧪 Testing the Application

1. **Signup**: Create a new account with email and password
2. **Login**: Sign in with your credentials
3. **Create Todo**: Add a new todo with title and optional description
4. **List Todos**: View all your todos on the dashboard
5. **Update Todo**: Click "Edit" to modify a todo
6. **Toggle Complete**: Click checkbox to mark as done/undone
7. **Delete Todo**: Click "Delete" to remove a todo
8. **Password Reset**: Use forgot password flow to reset your password
9. **Logout**: Sign out and return to login page

## 🎨 UI Features

- Responsive design using Tailwind CSS
- Loading states for async operations
- Error messages for failed operations
- Confirmation dialogs for destructive actions
- Color-coded pages for different sections
- Visual feedback for todo completion
- Clean and modern interface

## 📊 Database Collections

### Users
- `_id` - MongoDB ObjectId
- `email` - User email (unique)
- `password` - Hashed password
- `resetPasswordToken` - Password reset token (hashed)
- `resetPasswordExpire` - Token expiration timestamp
- `createdAt` - Account creation timestamp
- `updatedAt` - Last update timestamp

### Todos
- `_id` - MongoDB ObjectId
- `title` - Todo title (required)
- `description` - Todo description (optional)
- `completed` - Completion status (boolean)
- `userId` - Reference to User (ObjectId)
- `createdAt` - Todo creation timestamp
- `updatedAt` - Last update timestamp

### ErrorLogs
- `_id` - MongoDB ObjectId
- `message` - Error message
- `stack` - Error stack trace
- `endpoint` - API endpoint where error occurred
- `method` - HTTP method (GET, POST, etc.)
- `statusCode` - HTTP status code
- `userId` - Reference to User (if available)
- `timestamp` - When error occurred

## 🚀 Deployment Tips

### Backend
- Set `NODE_ENV=production`
- Use environment variables for sensitive data
- Enable MongoDB IP whitelist
- Consider using PM2 for process management
- Add rate limiting for API routes

### Frontend
- Build production version: `npm run build`
- Update API URL to production backend
- Deploy to Vercel, Netlify, or similar
- Enable HTTPS in production

## 🐛 Common Issues & Solutions

**Issue**: Cannot connect to MongoDB
- Check connection string format
- Verify database user credentials
- Ensure IP is whitelisted
- Check network connectivity

**Issue**: CORS errors
- Verify backend CORS configuration
- Check frontend API URL
- Ensure backend is running

**Issue**: JWT token invalid
- Check JWT_SECRET matches between requests
- Verify token hasn't expired
- Clear localStorage and login again

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Node.js Guides](https://nodejs.org/en/docs/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Zustand Guide](https://docs.pmnd.rs/zustand)
- [React Query Docs](https://tanstack.com/query/latest)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 👨‍💻 Development Commands

### Backend
```bash
npm run dev   # Start development server with nodemon
npm start     # Start production server
```

### Frontend
```bash
npm run dev   # Start development server
npm run build # Build for production
npm run preview # Preview production build
```

## 📄 License

This project is created for educational purposes as part of a technical assignment.

## ✨ Future Enhancements

- Email service integration for password reset
- Todo categories and tags
- Due dates and reminders
- Todo sharing between users
- Search and filter functionality
- Dark mode support
- Mobile app version
- Export todos to PDF/CSV

---

Built with ❤️ using React, Node.js, and MongoDB
