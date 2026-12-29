# TaskFlow – Mission Control

A beginner-friendly MERN productivity dashboard for planning and completing missions.

## Features

- Dashboard with mission totals, completion progress, recent activity, XP, and levels
- Create, edit, complete, filter, sort, and delete missions
- Work, Learning, Personal, and Projects categories
- Priority, status, description, due date, and created date per mission
- Persistent XP and achievement milestones in MongoDB
- Responsive dark SaaS-style interface

## Requirements

- Node.js 20+
- MongoDB running locally or a MongoDB connection string

## Run the backend

```powershell
cd server
npm install
npm run dev
```

Set `server/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

## Run the frontend

In a second terminal:

```powershell
cd client
npm install
npm run dev
```

Open the Vite URL, normally `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API and database health |
| GET | `/api/tasks` | List missions |
| POST | `/api/tasks` | Create a mission |
| PATCH | `/api/tasks/:id` | Edit a mission |
| DELETE | `/api/tasks/:id` | Delete a mission |
| GET | `/api/profile` | Read XP, achievements, and dashboard stats |
| POST | `/api/profile/complete/:id` | Complete a mission and award XP once |

XP is awarded only the first time a mission becomes completed. Reopening and completing the same mission again does not duplicate the reward.
