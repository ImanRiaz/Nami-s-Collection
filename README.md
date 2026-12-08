# Nami's Collection

A complete MERN women's fashion boutique with secure JWT authentication and role-based access control.

## Features

- Elegant responsive boutique UI
- Public home, shop, about and contact pages
- Registration and login with bcrypt password hashing
- HTTP-only JWT cookie support plus bearer-token support
- Protected normal-user and admin dashboards
- Admin user search, role updates and deletion
- Own-profile viewing and editing with secure password updates
- Backend-enforced role restrictions
- Product detail pages, a persistent cart and account-linked order checkout
- A dedicated modest-wear collection and validated 11-digit checkout phone numbers

## Tech Stack

React, React Router, Axios, Vite, Node.js, Express.js, MongoDB, Mongoose, bcryptjs, JWT and CSS.

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection

## Installation

```bash
cd backend
npm install
copy .env.example .env
cd ../frontend
npm install
copy .env.example .env
```

Update `backend/.env` with a real `MONGO_URI` and a strong random `JWT_SECRET`.

## Create the Initial Admin

Set `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`, then run:

```bash
cd backend
npm run create-admin
```

The script creates or promotes the configured account to `admin`.

## Run the Project

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/logout` | Public |
| GET | `/api/auth/profile` | Authenticated |
| GET | `/api/users` | Admin |
| GET | `/api/users/:id` | Owner or Admin |
| PUT | `/api/users/:id` | Owner or Admin |
| DELETE | `/api/users/:id` | Admin |
| POST | `/api/orders` | Authenticated customer |
| GET | `/api/orders/mine` | Authenticated customer |

## Testing Accounts

1. Register a customer through `/signup`. The public API always assigns `role: "user"`.
2. Log in to test the customer dashboard and profile editing.
3. Seed the admin account, then log in through `/login`.
4. In the admin dashboard, verify user listing, search, role updates and deletion.
5. From Shop, open a product, add it to the cart, and complete checkout while logged in. Orders are stored with server-calculated prices; the current checkout uses cash on delivery.

Normal users receive `403 Forbidden` for admin-only APIs and cannot change their own role or modify another user's account.

## Deploy to Vercel

The root `vercel.json` configures the `frontend` and `backend` as services in one Vercel project. Import the repository with its root directory set to the repository root; the service configuration handles each app's build separately. The API remains available under `/api`, and frontend routes support direct links.

Add these environment variables in the Vercel project settings:

| Variable | Required | Value |
|---|---|---|
| `MONGO_URI` | Yes | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Yes | A strong, private signing secret |
| `VITE_API_URL` | Yes | `/api` |
| `JWT_EXPIRES_IN` | No | Token lifetime; defaults to `7d` |

`CLIENT_URL` is only needed if the frontend is hosted on a different origin; the default single-domain setup does not require it. Vercel supplies `PORT` and `NODE_ENV`. `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` are only needed when running the one-time `npm run create-admin` script, not for normal app runtime.

## Local In-Memory Database

For a quick local demo without a MongoDB service installed, run the backend with `npm run dev:local`. It starts a temporary MongoDB instance in memory, so users and orders are cleared when the backend stops. For persistent data, configure `MONGO_URI` and run the backend with `npm run dev`.
