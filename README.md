# Stayora — Hotel Management System

A full-stack hotel listing and property management web application built with **React**, **Redux Toolkit**, **Node.js / Express**, and **PostgreSQL**. Stayora provides a responsive dashboard, card-based property directory with search, price filtering, and server-side pagination, full CRUD operations with local image uploads, and interactive map/geolocation views for each property.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Database Setup (PostgreSQL)](#1-database-setup-postgresql)
  - [2. Backend Setup](#2-backend-setup)
  - [3. Frontend Setup](#3-frontend-setup)
  - [Quick Start on Windows](#quick-start-on-windows)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)
- [Frontend Routes & Architecture](#frontend-routes--architecture)
- [Notes & Troubleshooting](#notes--troubleshooting)

---

## Features

### Frontend (React SPA)
- **Dashboard Overview**: Displays property metrics (Total Hotels, Average Price in ₹, Premium Hotels priced ₹5,000+, and Recent Listings) alongside the latest hotel cards.
- **Card-Based Hotel Directory (`/hotels`)**:
  - Live search by hotel title (server-side `ILIKE` query).
  - Collapsible minimum and maximum price filters.
  - Client-side price sorting (Default, Low to High, High to Low).
  - Server-side pagination (`9` properties per page using `limit` and `offset`).
  - Delete confirmation modal with completion feedback.
- **Reusable Add / Edit Form (`/add-hotel`, `/edit-hotel/:id`)**:
  - Client-side validation for hotel name (min 3 chars), description, positive nightly price, and optional latitude (`-90` to `90`) / longitude (`-180` to `180`).
  - Image upload with file-type and 5 MB size checks plus live preview.
- **Hotel Details & Location (`/hotels/:id`)**:
  - Full property overview, nightly pricing card, and coordinates.
  - Embedded Google Maps view using stored coordinates (plus an external Google Maps link).
  - Browser Geolocation API integration ("Find My Current Location").
- **Image Fallback System**: Includes 16 bundled sample photographs (`public/hotel-01.jpg` – `public/hotel-16.jpg`) used automatically when a hotel record has no uploaded image or an image fails to load.
- **Dynamic SEO Metadata**: Page titles, meta descriptions, and Open Graph tags managed via `react-helmet-async`.

### Backend (REST API)
- **Express 5 + PostgreSQL (`pg`)**: Native parameterized SQL queries without an ORM.
- **Full Hotel CRUD**: Create, list/filter/paginate, retrieve by ID, update, and delete hotel records.
- **Local Image Uploads**: Handled via `multer` (JPG, PNG, WEBP, GIF up to 5 MB), stored in `hotel-management-backend/uploads/`, served statically at `/uploads`, and automatically cleaned up from disk when a hotel is deleted.
- **Health Check**: `GET /api/health` verifies database connectivity.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, Redux Toolkit, React Redux, React Router v7, Axios, React Helmet Async, Lucide React |
| **Backend** | Node.js, Express 5, Multer 2, CORS, dotenv |
| **Database** | PostgreSQL (`pg` driver) |

---

## Project Structure

```text
Stayora_Hotel_Management_Advanced_Fixed/
├── README.md                          # Project documentation (this file)
├── README-START-HERE.md               # Quick-start notes
├── START-BACKEND.bat                  # Windows launcher for the backend API
├── START-FRONTEND.bat                 # Windows launcher for the frontend app
├── TASK-CHECKLIST.txt                 # Feature completion checklist
├── FIXES-APPLIED.txt                  # Summary of applied fixes
├── hotel-management-backend/
│   ├── middleware/
│   │   └── upload.js                  # Multer image upload config (5 MB, JPG/PNG/WEBP/GIF)
│   ├── routes/
│   │   └── hotelRoutes.js             # CRUD, search, filter, and pagination routes
│   ├── uploads/                       # Local directory for uploaded hotel images
│   ├── db.js                          # PostgreSQL connection pool
│   ├── schema.sql                     # Database table and index definitions
│   ├── seed.sql                       # Optional 8 sample hotel records
│   ├── server.js                      # Express app entry point
│   ├── package.json
│   └── .env                           # Backend environment variables
└── hotel-management-frontend/
    ├── public/                        # 16 fallback hotel images (hotel-01.jpg ... hotel-16.jpg)
    ├── src/
    │   ├── components/
    │   │   ├── HotelCard.jsx          # Reusable property card component
    │   │   ├── HotelCard.css
    │   │   ├── HotelForm.jsx          # Reusable Add/Edit form with validation & preview
    │   │   ├── Navbar.jsx             # Top bar
    │   │   └── Sidebar.jsx            # Responsive navigation sidebar
    │   ├── pages/
    │   │   ├── Dashboard.jsx          # Overview metrics & recent listings
    │   │   ├── Hotels.jsx             # Searchable, filterable, paginated directory
    │   │   ├── AddHotel.jsx           # Create hotel page
    │   │   ├── EditHotel.jsx          # Update hotel page
    │   │   ├── HotelDetails.jsx       # Property details, map & geolocation
    │   │   └── NotFound.jsx           # 404 fallback page
    │   ├── redux/
    │   │   ├── hotelSlice.js          # Async thunks & Redux state
    │   │   └── store.js               # Redux store configuration
    │   ├── services/
    │   │   └── hotelAPI.js            # Axios API client
    │   ├── utils/
    │   │   └── imageHelper.js         # Uploaded & fallback image URL resolver
    │   ├── App.jsx                    # Layout & route definitions
    │   └── main.jsx                   # App entry point
    ├── vite.config.js
    ├── package.json
    └── .env                           # Frontend environment variables
```

---

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **PostgreSQL** (running locally or accessible via network)

> **Important:** The backend and frontend are separate packages with independent `package.json` files. Always install dependencies and run npm scripts inside `hotel-management-backend/` and `hotel-management-frontend/` rather than the root folder.

---

## Getting Started

### 1. Database Setup (PostgreSQL)

Create the database using `psql` or pgAdmin:

```sql
CREATE DATABASE hotel_management;
```

Run the schema script to create the `hotels` table and indexes:

```bash
psql -U postgres -d hotel_management -f hotel-management-backend/schema.sql
```

*(Optional)* Seed 8 sample hotel listings (uses the 16 bundled frontend fallback images automatically):

```bash
psql -U postgres -d hotel_management -f hotel-management-backend/seed.sql
```

### 2. Backend Setup

```bash
cd hotel-management-backend
npm install
```

Ensure `hotel-management-backend/.env` is configured with your PostgreSQL credentials (see [Environment Variables](#environment-variables)), then start the server:

```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The API runs at `http://localhost:5000` by default. Verify connectivity at `http://localhost:5000/api/health`.

### 3. Frontend Setup

Open a second terminal:

```bash
cd hotel-management-frontend
npm install
npm run dev
```

Vite will serve the frontend (by default at `http://localhost:5173`).

Other available frontend scripts:
- `npm run build` — Build production bundle
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint checks

### Quick Start on Windows

After setting up PostgreSQL and configuring `.env`, you can double-click:
1. `START-BACKEND.bat`
2. `START-FRONTEND.bat`

Each script automatically runs `npm install` if `node_modules` is missing and launches `npm run dev`.

---

## Environment Variables

### Backend (`hotel-management-backend/.env`)

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=hotel_management
```

### Frontend (`hotel-management-frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Request Body / Query Params |
| --- | --- | --- | --- |
| `GET` | `/` | API status check | — |
| `GET` | `/api/health` | Database connectivity check | — |
| `GET` | `/api/hotels` | List, search, filter, and paginate hotels | Query: `title`, `minPrice`, `maxPrice`, `limit` (`1`–`100`, default `10`), `offset` (`>= 0`, default `0`) |
| `GET` | `/api/hotels/:id` | Get a single hotel by ID | — |
| `POST` | `/api/hotels` | Create a new hotel | `multipart/form-data`: `title` (required), `price` (required, `>= 0`), `description`, `latitude`, `longitude`, `image` (file) |
| `PUT` | `/api/hotels/:id` | Update an existing hotel | `multipart/form-data`: `title`, `price`, `description`, `latitude`, `longitude`, `image` (optional replacement file) |
| `DELETE` | `/api/hotels/:id` | Delete a hotel and its uploaded image | — |

### Example `GET /api/hotels` Response

```json
{
  "message": "Hotels fetched successfully",
  "total": 8,
  "hotels": [
    {
      "id": "1",
      "title": "The Grand Palace",
      "description": "A premium city hotel with elegant rooms, a rooftop dining space and warm hospitality.",
      "image": null,
      "latitude": "13.0827000",
      "longitude": "80.2707000",
      "price": "5200.00",
      "created_at": "2026-01-01T00:00:00.000Z",
      "updated_at": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

---

## Database Schema

Defined in `hotel-management-backend/schema.sql`:

- **Table**: `hotels`
  - `id` — `BIGSERIAL PRIMARY KEY`
  - `title` — `VARCHAR(180) NOT NULL`
  - `description` — `TEXT`
  - `image` — `TEXT` (stores `/uploads/<filename>` or `NULL`)
  - `latitude` — `NUMERIC(10, 7)` (`CHECK` between `-90` and `90`)
  - `longitude` — `NUMERIC(10, 7)` (`CHECK` between `-180` and `180`)
  - `price` — `NUMERIC(12, 2) NOT NULL` (`CHECK (price >= 0)`)
  - `created_at` — `TIMESTAMPTZ NOT NULL DEFAULT NOW()`
  - `updated_at` — `TIMESTAMPTZ NOT NULL DEFAULT NOW()`
- **Indexes**:
  - `idx_hotels_title` (GIN full-text index on `title`)
  - `idx_hotels_price` (B-tree on `price`)
  - `idx_hotels_created_at` (B-tree on `created_at DESC`)

---

## Frontend Routes & Architecture

| Route | Page Component | Purpose |
| --- | --- | --- |
| `/` | `Dashboard` | Property statistics and 4 most recent listings |
| `/hotels` | `Hotels` | Full directory with search, price range filter, price sort, pagination, and delete modal |
| `/add-hotel` | `AddHotel` | Create a new property using `HotelForm` |
| `/hotels/:id` | `HotelDetails` | Detailed property view, embedded Google Map, and browser Geolocation |
| `/edit-hotel/:id` | `EditHotel` | Edit an existing property using `HotelForm` |
| `*` | `NotFound` | Custom 404 page |

---

## Notes & Troubleshooting

- **Database Connection Errors**: Verify PostgreSQL is running, the `hotel_management` database exists with `schema.sql` applied, and credentials in `hotel-management-backend/.env` are accurate.
- **Port Conflicts**: If port `5000` is in use, update `PORT` in `hotel-management-backend/.env` and update `VITE_API_URL` in `hotel-management-frontend/.env` to match. If the frontend runs on a port other than `5173`, update `CLIENT_URL` in `hotel-management-backend/.env` for CORS.
- **Uploaded Images Not Loading**: Confirm the backend is running and serving `/uploads/<filename>` (e.g., `http://localhost:5000/uploads/<filename>`).
- **Geolocation**: Browser location permission is only required when clicking **Find My Current Location** on the hotel details page; property maps work directly from saved coordinates.
