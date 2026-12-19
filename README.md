# QuacksApp

A real-time messaging application built to bring conversations and media
sharing into one place.

QuacksApp is a full-stack chat application featuring user
authentication, direct conversations, contact management, media sharing,
status updates (Poodle), and account preferences.

```{=html}
<p align="center">
```
`<img src="docs/screenshots/login.png" alt="QuacksApp login page" width="800">`{=html}
```{=html}
</p>
```
## Features

### Authentication

-   User registration and login using a phone number.
-   Password-based account authentication.
-   Remember-me option on the authentication screens.

### Messaging

-   Real-time direct messaging.
-   Conversation list with message previews.
-   Message search.
-   Image and video sharing.
-   Message and conversation interactions.

### Contacts

-   Find and add registered users by phone number.
-   Browse contacts and open a conversation or contact profile.

### Poodle (Status Updates)

-   Share status updates with contacts.
-   View status updates in a dedicated viewer.
-   Share text and media through status updates.

### Profile and Settings

-   View and edit account profile information.
-   Manage application preferences.
-   Access privacy, device, notification, and data-related settings.

## Screenshots

### Authentication

  -----------------------------------------------------------------------------
  Login                               Create account
  ----------------------------------- -----------------------------------------
  ![Login                             ![Create account
  page](docs/screenshots/login.png)   page](docs/screenshots/makeAccount.png)

  -----------------------------------------------------------------------------

### Main Application

![Main chat interface](docs/screenshots/mainMenu.png)

### Chat and Contacts

  ----------------------------------------------------------------------------------
  Chat menu                              Add contact
  -------------------------------------- -------------------------------------------
  ![Chat                                 ![Add
  menu](docs/screenshots/chatmenu.png)   contact](docs/screenshots/addContact.png)

  ----------------------------------------------------------------------------------

### Poodle --- Status Updates

  -----------------------------------------------------------------------------------
  Poodle overview                          Status viewer
  ---------------------------------------- ------------------------------------------
  ![Poodle                                 ![Poodle status
  overview](docs/screenshots/poodle.png)   viewer](docs/screenshots/poodleView.png)

  -----------------------------------------------------------------------------------

### Profile and Settings

![Profile and settings](docs/screenshots/setting.png)

## Tech Stack

The project is organized into separate frontend and backend
applications.

### Frontend

-   React
-   Vite
-   React Router
-   Zustand
-   Axios
-   Socket.IO Client

### Backend

-   Node.js
-   Express
-   Socket.IO
-   Prisma ORM
-   JSON Web Token (JWT)
-   bcrypt
-   Multer

### Database and Development Tools

-   PostgreSQL
-   Docker
-   Docker Compose

## Project Structure

``` text
chat-app/
├── backend/                # API, authentication, database access and sockets
├── frontend/               # React client application
├── docs/
│   └── screenshots/        # Application screenshots used in this README
├── docker-compose.yml      # Local development services
└── README.md
```

## Getting Started

### Prerequisites

Install the following tools before running the project:

-   Git
-   Node.js 20.19+ and npm
-   Docker Desktop (or Docker Engine with Docker Compose)

### 1. Clone the repository

``` bash
git clone https://github.com/NevanZeffano/chat-app.git
cd chat-app
```

### 2. Start the database services

Start the services defined in the Docker Compose file:

``` bash
docker compose up -d
```

Check that the containers are running:

``` bash
docker compose ps
```

### 3. Configure and install the backend

``` bash
cd backend
npm install
```

Create a backend `.env` from the checked-in example and replace the
development values as needed:

``` powershell
Copy-Item .env.example .env
```

Run this command from the `backend` directory in PowerShell. Keep real
credentials in environment files or your hosting provider's secret
settings; never commit them.

Generate the Prisma Client and apply the project's database migrations
using the Prisma configuration included in the backend:

``` bash
npx prisma generate --config prisma7.config.ts
npx prisma migrate dev --config prisma7.config.ts
```

Start the backend using the development script defined in
`backend/package.json`:

``` bash
npm run dev
```

### 4. Install and run the frontend

Open a second terminal from the repository root:

``` bash
cd frontend
npm install
npm run dev
```

Use the local URL printed by Vite in the terminal to open the
application.

For local development, copy `frontend/.env.example` to
`frontend/.env.local`. Set
`VITE_API_URL` to the REST API base ending in `/api`, and
`VITE_SOCKET_URL` to the backend origin. Restart Vite after changing
these values.

## Environment Configuration

| Variable | Used by | Purpose |
| --- | --- | --- |
| `NODE_ENV` | Backend | Set to `production` on the backend host; local example uses `development`. |
| `PORT` | Backend | HTTP port; defaults to `3000` locally and is usually provided by the host. |
| `DATABASE_URL` | Backend | PostgreSQL connection string used by Prisma. |
| `JWT_SECRET` | Backend | Private signing secret; use a long, unique random value. |
| `CORS_ORIGINS` | Backend | Comma-separated exact browser origins, with no trailing paths or wildcard. Local origins are defaults outside production. |
| `CLOUDINARY_URL` | Backend | Cloudinary credential URL. Optional locally; required in production so avatar, message, and status uploads persist across restarts. |
| `VITE_API_URL` | Frontend | Public REST API base URL, ending in `/api`. |
| `VITE_SOCKET_URL` | Frontend | Public backend origin used by Socket.IO. |
| `VITE_APP_VERSION` | Frontend | Optional public version label displayed in settings. |

Only public service URLs belong in `VITE_*` variables: Vite embeds those
values in the browser bundle. Never put `JWT_SECRET`, `DATABASE_URL`,
`CLOUDINARY_URL`, database passwords, or other private credentials in
frontend variables.

**Security notes:**

- Never commit `.env` files or real credentials.
- Use a strong, unique secret for JWT signing.
- Do not publish real user phone numbers, private messages, or personal
  information in screenshots.
- Use separate credentials for development and production.

## Production Deployment Preparation

The application is prepared for a Vercel frontend and a Node.js backend
host such as Render or Railway. Use managed PostgreSQL and configure
Cloudinary for persistent uploads; local uploads remain available for
development but are lost when an ephemeral production instance restarts.

Set these backend variables in the backend host's secret/environment
settings:

- `PORT`: use the provider-assigned port (the application also defaults
  to `3000`).
- `NODE_ENV=production`.
- `DATABASE_URL`: the managed PostgreSQL connection string.
- `JWT_SECRET`: a private, long, randomly generated secret.
- `CORS_ORIGINS`: the exact Vercel frontend origin, such as
  `https://your-app.vercel.app`; add any custom domain as another
  comma-separated origin.
- `CLOUDINARY_URL`: the Cloudinary credential URL. Required for durable
  media uploads on an ephemeral filesystem.

For Vercel, set `VITE_API_URL` to
`https://your-backend-host/api` and `VITE_SOCKET_URL` to
`https://your-backend-host`. These values are public, not credentials.
The backend exposes `/api/health` for a provider health check. Ensure the
backend host supports WebSocket connections for Socket.IO.

Apply committed database migrations during a controlled release, before
starting the new application version:

``` bash
cd backend
npm ci
npx prisma generate --config prisma7.config.ts
npm run db:migrate:deploy
npm start
```

`db:migrate:deploy` applies pending Prisma migrations without resetting
or dropping data. Do not use `prisma migrate reset` in production.
Existing local media files are not moved automatically; copy any media
that must be retained to Cloudinary and update its stored URLs before
switching away from the local filesystem.

## Development

This project is intended for local development. The frontend and backend
are run in separate terminal sessions, while Docker Compose provides the
local supporting services.

## Project Status

QuacksApp is a personal full-stack development project. Its features and
implementation may continue to evolve.

## License

No license has been specified for this repository yet.
