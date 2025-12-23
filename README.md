# Bandit Game - Platform Core Frontend - Team 1

React + TypeScript + Vite + Tailwind frontend for the **BanditGames** platform.

**Note:** This is the frontend for the Connect 4 Python game.

## Tech stack

- React 19
- TypeScript
- Vite
- React Router
- TanStack React Query
- Tailwind CSS
- Keycloak (`keycloak-js`)
- STOMP over WebSocket (`@stomp/stompjs`)
- Sonner (toasts)
- Framer Motion

---

## Features (high level)

- **Authentication** via Keycloak (SSO) + role-based UI
- **Store**: browse games, filters/search, add to basket
- **Basket & checkout**: basket persisted in `localStorage`, creates checkout session via backend
- **Library**: show owned games, favorites, stats sidebar, game modal
- **Social**: friend search + requests + friends list
- **Lobby**: create/join lobby, select AI difficulty or multiplayer, realtime state via WS, redirects into the game when
  ready
- **Stats**: aggregated player stats + match/game summary pages
- **Developer dashboard**: register games, view your registered games
- **Admin dashboard**: manage all registered games (approve/disable)
- **Chatbot**: floating assistant button (optional backend)

---

## Prerequisites

- Node.js (recommended: **v22** to match the Docker build image)
- A running Keycloak instance configured for this platform
- A running Platform Core Backend
- (Optional) a running chatbot service

---

## Environment variables

Vite reads environment variables from `.env.*` files and exposes only variables prefixed with `VITE_`.

Start from `.env.example` and create a local file (recommended) called `.env.local`.

Required:

- `VITE_API_URL`
- `VITE_KC_URL`
- `VITE_KC_REALM`
- `VITE_KC_CLIENT_ID`
- `VITE_WS_URL`

Optional:

- `VITE_CHATBOT_URL`

Example (`.env.local`):

```
VITE_API_URL=http://localhost:6969
VITE_WS_URL=ws://localhost:6969/ws

VITE_KC_URL=http://localhost:8180
VITE_KC_REALM=platform-core
VITE_KC_CLIENT_ID=react-client

VITE_CHATBOT_URL=http://localhost:8002
```

Notes:

- **REST API** base URL is taken from `VITE_API_URL` (fallback: `http://localhost:6969`).
- **WebSocket** URL is taken from `VITE_WS_URL` (no fallback; the lobby hook logs an error if missing).
- **Keycloak** config is taken from the `VITE_KC_*` variables.
- `VITE_BACKEND_URL` exists in `.env.example` but the code uses `VITE_API_URL` for REST calls.

---

## Local development

Install dependencies:

```bash
npm install
```

Start dev server:

```bash
npm run dev
```

By default Vite serves on `http://localhost:5173`.

## Docker

A multi-stage Docker build is provided:

- Stage 1: build the Vite app
- Stage 2: serve static files via nginx

---

## App structure

Key folders in `src/`:

- `pages/`
    - Route-level pages (Store, Library, Lobby, Profile, Admin/Dev dashboards, etc.)
- `components/`
    - UI components grouped by feature (store, lobby, library, profile, etc.)
- `services/`
    - HTTP clients and API wrappers
    - `api.ts` defines Axios instances and attaches Keycloak tokens
- `hooks/`
    - React Query hooks and feature hooks (store, library, lobby websocket)
- `context/`
    - `security/` Keycloak integration + derived role flags
    - `basket/` basket persistence and lifecycle
- `model/`
    - Shared TypeScript types used across components/services
