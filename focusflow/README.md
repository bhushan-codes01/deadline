# FocusFlow

FocusFlow is a MERN task and deadline manager. This repository currently contains
Phase 1: the React/Vite/Tailwind client, the Express server, and a shared health
check used to confirm that both apps communicate.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer

## Install

```bash
npm install
```

## Run in development

```bash
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:5000
- Health endpoint: http://localhost:5000/api/health

The Vite development server proxies `/api` requests to the Express server.

## Build

```bash
npm run build
```

## Project structure

- `client/src`: React UI, styles, and API requests
- `server/app.js`: Express application setup and routes
- `server/server.js`: server startup entry point

Authentication, task CRUD, MongoDB, and AI features will be added in later phases.
