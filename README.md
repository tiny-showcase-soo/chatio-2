# chatio-2

Real-time chat application: register, log in, search for users, and exchange messages (including files) over WebSockets.

**Live frontend:** https://chat-io-2-frontend.vercel.app

## Features

- **Auth** — register/login with bcrypt hashing, Flask-Login sessions, and email OTP verification (Flask-Mail)
- **Real-time messaging** — Socket.IO rooms per conversation
- **User search** — search all users or only people you've interacted with
- **File sharing** — attach files to messages
- **Persisted conversations** — SQLite via Flask-SQLAlchemy

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Flask 3, Flask-SocketIO, Flask-Login, Flask-SQLAlchemy, Flask-Mail, WTForms |
| Frontend | React 19, Vite, react-router-dom, socket.io-client, GSAP |
| Styling | SCSS → CSS |
| Database | SQLite (`api/tmp/database.db`) |
| Hosting | Vercel (backend via `@vercel/python`, frontend static build) |

## Project Structure

```
chatio-2/
├── api/
│   ├── backend.py          # Flask app: REST routes + Socket.IO handlers
│   ├── requirements.txt
│   └── vercel.json
└── frontend/
    └── src/
        ├── home/           # Chat UI
        ├── login/
        ├── register/
        ├── styles/         # SCSS sources + compiled CSS
        └── App.jsx         # Routes: /, /login, /register
```

## Getting Started

### Backend

```sh
cd api
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

Create `api/.env`:

```
SENDER_EMAIL=your@gmail.com
GOOGLE_APP_PASSWORD=your-app-password
FRONT_END_URI=http://localhost:5173
```

Run:

```sh
python backend.py    # serves on PORT (default 5321)
```

### Frontend

```sh
cd frontend
npm install
npm run dev          # http://localhost:5173
npm run compile      # compile SCSS → CSS
```

Point the frontend at the backend with `VITE_BACKEND_URI` (e.g. `VITE_BACKEND_URI=http://localhost:5321` in `frontend/.env`).

## Deployment

- **Frontend** — Vercel static build (`frontend/vercel.json`), live at chat-io-2-frontend.vercel.app
- **Backend** — Vercel Python build (`api/vercel.json`), serving the Flask app including Socket.IO
