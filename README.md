# CRUD Social Network

A full-stack CRUD application featuring user authentication and a social network-style frontend for creating, viewing, and searching posts. Built with Node.js (Express, MongoDB) and React (Vite, TailwindCSS).

## Status

**INCOMPLETE**

## Features

- **User Authentication**: Sign up and login with JWT tokens, server-side password hashing and validation.
- **Create, Read, Update, Delete Posts**: Users can create posts with a title and body, view all posts, and search/filter them.
- **Frontend**: Responsive React SPA using Vite, TailwindCSS, and modern hooks.
- **Backend**: Express REST API with MongoDB, modular controllers and routes.

## Technologies Used

- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, CORS, dotenv, morgan.
- **Frontend**: React, Vite, TailwindCSS, Axios.

## Project Structure

```
backend/
  Controller/
    Auth/
      authController.js
    Error/
      pageNotFound.js
  Config/
    db.js
  Model/
    user.js
  Routes/
    authRoute.js
  app.js

frontend/social-networks/
  src/
    Pages/
      CreatePost.jsx
      Posts.jsx
    libs/
      apis.js
      axios.js
    Components/
      Loding.jsx
  vite.config.js
  eslint.config.js
```

## Getting Started

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```
2. **Configure Environment**
   - Create a `.env` file:
     ```
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     PORT_NO=3000
     ```
3. **Run Server**
   ```bash
   npm start
   ```
   The Express server will start and connect to MongoDB.

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend/social-networks
   npm install
   ```
2. **Configure Environment**
   - Create a `.env` file:
     ```
     VITE_API_URL=http://localhost:3000
     ```
3. **Run Development Server**
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /auth/signup` - Register new user.
- `POST /auth/login` - Login user and receive JWT.
- (Extend with CRUD endpoints for posts as needed.)
