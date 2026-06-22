# Mini Social Post App

A simple social media application inspired by the TaskPlanet Social Page.

## Tech Stack
- **Frontend**: React.js (Vite) + React Bootstrap
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT

## Folder Structure
```
social-app/
├── backend/    # Node.js + Express + MongoDB API
└── frontend/   # React.js client
```

## Features
- Email/password signup & login
- Create posts with text, image, or both
- Public feed showing all posts
- Like / unlike posts
- Comment on posts
- See usernames of users who liked / commented
- Likes and comments update instantly in UI

## Running Locally

### Backend
```bash
cd backend
npm install
# create .env (see backend/.env.example)
npm run dev
```
Runs on http://localhost:5000

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173

## Deployment
- **Frontend**: Vercel or Netlify (build with `npm run build`, publish `dist/`)
- **Backend**: Render (Web Service, build `npm install`, start `npm start`)
- **Database**: MongoDB Atlas (set `MONGO_URI` env var on Render)

Set `VITE_API_URL` on the frontend host to point to your deployed backend URL.

## MongoDB Collections
Only **two** collections as required:
1. `users` — { username, email, password (hashed) }
2. `posts` — { user, text, image, likes[], comments[] }
