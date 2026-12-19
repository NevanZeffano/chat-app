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
-   Node.js and npm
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

Create a local `.env` file using the environment variable names and
values required by the backend configuration. Do not copy real
credentials into this README or commit the `.env` file.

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

The frontend uses `http://<frontend-host>:3000` for the backend by
default. To use another backend address, set `VITE_BACKEND_URL` in the
frontend environment (for example, `https://chat.example.com`) and
restart Vite. In production, route that address to the backend API,
Socket.IO, and uploads through a TLS-capable reverse proxy.

## Environment Configuration

The backend requires environment configuration for its database
connection, authentication, and any external media service used by the
application.

Create `backend/.env` locally and follow the variable names expected by
the backend configuration or the provided environment example, if
available.

**Security notes:** - Never commit `.env` files or real credentials. -
Use a strong, unique secret for JWT signing. - Do not publish real user
phone numbers, private messages, or personal information in
screenshots. - Use separate credentials for development and production.

## Development

This project is intended for local development. The frontend and backend
are run in separate terminal sessions, while Docker Compose provides the
local supporting services.

## Project Status

QuacksApp is a personal full-stack development project. Its features and
implementation may continue to evolve.

## License

No license has been specified for this repository yet.
