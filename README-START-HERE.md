# Stayora – Hotel Management System

A full-stack hotel listing and management SPA built to match the supplied task letter.

## Included features

### Frontend (React + Redux)
- Responsive dashboard and hotel listing cards (not a table).
- Reusable Add/Edit hotel form with validation.
- Image upload (JPG, PNG, WEBP, GIF), 5 MB limit and live preview.
- Sixteen included hotel photographs used as fallback images for records without uploads.
- Search by hotel title and filter by minimum/maximum price.
- Server-side pagination using `limit` and `offset`.
- Sort by price, view full hotel details, edit and delete with confirmation/success popup.
- Detail page with map based on the saved latitude/longitude and browser Geolocation API.
- Dynamic SEO title/meta description using React Helmet.
- Accessible image alt text and responsive layouts.

### Backend (Node.js + Express + PostgreSQL)
- `POST /api/hotels` – create a hotel with optional image upload.
- `GET /api/hotels` – list, search, price-filter and paginate.
- `GET /api/hotels/:id` – retrieve one hotel.
- `PUT /api/hotels/:id` – update hotel details and optionally replace image.
- `DELETE /api/hotels/:id` – delete a hotel and its uploaded image.
- Native parameterized PostgreSQL SQL queries (no ORM).
- Uploaded images stored locally in `hotel-management-backend/uploads`.

## Folder structure

```text
app folder/
  hotel-management-frontend/
    public/                 # 16 hotel images
    src/
      components/
      pages/
      redux/
      services/
      utils/
  hotel-management-backend/
    middleware/
    routes/
    uploads/
    schema.sql
    seed.sql
    .env.example
```

## Setup – first time

### 1. Create the PostgreSQL database
Open pgAdmin or psql and create a database named:

```sql
CREATE DATABASE hotel_management;
```

Select `hotel_management`, then run `hotel-management-backend/schema.sql`.
To add eight sample hotels for an immediate visual demo, also run `seed.sql` once. The included local photos automatically appear for these sample rows.

### 2. Configure the backend
Open a terminal in `hotel-management-backend`:

```bash
npm install
```

Copy `.env.example` to `.env`, then change `DB_PASSWORD` to your PostgreSQL password.

Start the API:

```bash
npm run dev
```

Expected API address: `http://localhost:5000`
Health check: `http://localhost:5000/api/health`

### 3. Start the frontend
Open a second terminal in `hotel-management-frontend`:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Important: run from the correct folders
Do not run `npm install` from the outer `app folder` because the frontend and backend have separate `package.json` files.

## Postman API examples
- GET all: `GET http://localhost:5000/api/hotels?limit=9&offset=0`
- Search: `GET http://localhost:5000/api/hotels?title=grand`
- Price filter: `GET http://localhost:5000/api/hotels?minPrice=2000&maxPrice=6000`
- Create: `POST http://localhost:5000/api/hotels` using `form-data` keys `image` (File), `title`, `description`, `latitude`, `longitude`, `price`.
- Update: `PUT http://localhost:5000/api/hotels/1` using `form-data`.
- Delete: `DELETE http://localhost:5000/api/hotels/1`.

## Troubleshooting
- If the API says database unavailable, check PostgreSQL is running, the database exists, and `.env` credentials are correct.
- If an uploaded image does not appear, open `http://localhost:5000/uploads/<filename>` to confirm the server is serving it.
- Browser location permission is required only for the current-location feature; the saved hotel coordinates still power the hotel map.
- If port 5000 is busy, change `PORT` in backend `.env` and update frontend `VITE_API_URL` and `VITE_API_URL` in its `.env` to the matching port.
