# Note Zipper: Note-Taking App (MERN Stack)

A full-stack **note-taking app** built with the **MERN stack** (MongoDB, Express, React and Node.js) and **Redux Toolkit**. Users register, log in and manage their own private notes, written in **Markdown** with a live preview, organized by category and searchable by title.

Built by following RoadsideCoder's [Note Zipper MERN tutorial](https://www.youtube.com/watch?v=IQXjO0t4XRM&list=PLKhlp2qtUcSYC7EffnHzD-Ws2xG-j3aYo).

## Features

- **Register and log in** with passwords hashed by bcrypt and a JWT that lasts 30 days, with the logged-in user saved in `localStorage`
- **Create, edit and delete notes,** each with a title, Markdown content and a category, with a confirmation prompt before deleting
- **Live Markdown preview** while writing, rendered with `react-markdown`
- **My Notes page** with notes in collapsible accordion cards, a category badge and instant **search by title** from the navbar
- **Profile page** to update your name, email and password
- **Private notes:** each user only sees their own notes, and the API checks ownership before updating or deleting
- **Loading spinners, error messages** and a 404 page

## API endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/users` | Public | Register a new user |
| POST | `/api/users/login` | Public | Log in and get a JWT |
| POST | `/api/users/profile` | Logged-in user | Update name, email or password |
| GET | `/api/notes` | Logged-in user | Get all of your notes |
| POST | `/api/notes/create` | Logged-in user | Create a note |
| GET | `/api/notes/:id` | Logged-in user | Get one of your notes |
| PUT | `/api/notes/:id` | Logged-in user | Update one of your notes |
| DELETE | `/api/notes/:id` | Logged-in user | Delete one of your notes |

Protected routes need the token in the header: `Authorization: Bearer <token>`.

## Tech stack

**Frontend:** React 18, Redux Toolkit, React Redux, React Router, React Bootstrap, Bootstrap 5, axios, react-markdown

**Backend:** Node.js, Express, MongoDB with Mongoose, JSON Web Tokens, bcryptjs, express-async-handler, CORS, dotenv

## How to run

**Prerequisites:** Node.js and a MongoDB database (local or free on [MongoDB Atlas](https://www.mongodb.com/atlas)).

1. **Backend:** create `backend/.env`:

```env
PORT=5000
MONGODB_URI=<your MongoDB connection string>
JWT_SECRET_KEY=<any long random string>
```

Then start the server:

```bash
cd backend
npm install
npm run dev    # or: npm start
```

2. **Frontend:** in a second terminal:

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`, and API requests are proxied to the backend on port 5000.

## Project structure

```
backend/
  controllers/   User and note logic
  middlewares/   JWT protection and error handling
  models/        Mongoose schemas: User and Note
  routes/        User and note routes
  config/        MongoDB connection
frontend/src/
  screens/       Landing page, My Notes, create note, edit note, profile and 404
  components/    Header with search, footer, login, register, loader and error message
  redux/         Store and slices for user, notes, updating and deleting notes
```
