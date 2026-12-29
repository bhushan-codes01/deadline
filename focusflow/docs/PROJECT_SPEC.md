# FocusFlow Project Specification

FocusFlow is a production-quality MERN task and deadline manager for students and
professionals. The project is built in phases and is a learning portfolio project.

## Technology

- Client: React, JavaScript ES6+, Vite, Tailwind CSS, React Router, Axios, Lucide React
- Server: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Zod
- AI: Google Gemini API through `@google/genai`, structured JSON responses
- Deployment: Vercel for the client and Render for the server

## Architecture

The client lives in `client/src` and the server in `server`. Express routes call
controllers, controllers call services, and services use Mongoose models. Only
the Gemini provider will communicate with the Gemini SDK.

## Data ownership

Every user-owned document stores `userId`. Every query must filter by the verified
user ID; request bodies must never supply the identity of the acting user.
Subtasks are tasks whose `parentTaskId` belongs to the same user.

## Core phases

1. Client/server setup and health check.
2. UI foundation, tokens, themes, layout, routing, and sample data.
3. MongoDB connection, Mongoose models, validation, and centralized errors.
4. Authentication and protected routes.
5. Task CRUD and dashboard using real data.
6. Gemini provider, schemas, limits, and usage tracking.
7. AI generator, breakdown, prioritization, and assistant.
8. Testing and security review.
9. Deployment and documentation.

## API response format

Success responses use `{ success: true, data }`. Errors use
`{ success: false, error: { code, message, details } }`.

## Phase 3 model requirements

- `User`: name, unique lowercase email, selected-out password hash, time zone.
- `Task`: user ownership, task fields, parent task reference, overdue calculated
  from due date and status, and indexes for user/status, user/due date, and
  user/parent task.
- `Conversation`: user ownership, bounded message history, and update-time index.
- `AIUsage`: user ownership, feature/model, token counts, success, duration, and
  creation-time index.

Dates are stored in UTC and displayed in the user's time zone. Secrets stay in
environment variables and platform secret stores.
