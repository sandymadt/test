# Inventory Management System

A full-stack Inventory Management System built with the MERN stack. The app lets you create, edit, delete, search, and filter products while highlighting low-stock items.

## Tech Stack

- MongoDB
- Express
- React
- Node.js
- Mongoose
- Axios
- Vite

## Features

- REST API for product CRUD operations
- Low-stock detection when quantity is less than or equal to `minStock`
- Search by product name
- Filter by category
- Loading and empty states
- Clean responsive UI
- Local fallback mode if MongoDB is unavailable

## Folder Structure

```text
backend/
  config/
  controllers/
  models/
  routes/
  server.js

frontend/
  src/
    components/
    context/
    layouts/
    pages/
    services/
    utils/
    App.js
```

## API Endpoints

Base paths supported:
- `/api/products`
- `/products`

### Products

- `POST /products` - Add a new product
- `GET /products` - Get all products
- `PUT /products/:id` - Update a product
- `DELETE /products/:id` - Delete a product
- `GET /products/low-stock` - Get products where quantity is less than or equal to minStock

## Product Schema

- `id`
- `name`
- `category`
- `price`
- `quantity`
- `minStock`
- `createdAt`

## Setup Instructions

### 1. Prerequisites

- Node.js 18 or newer
- MongoDB running locally, or a valid MongoDB Atlas connection string

### 2. Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

If you want to use a local MongoDB instance, keep `MONGO_URI` pointed at your database. If MongoDB is not running, the backend will still start in fallback mode with in-memory data.

### 3. Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The frontend expects the API at `/api/products`. Vite is configured to proxy requests to `http://localhost:5000`.

### 4. Run the App

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## Assumptions

- Product IDs come from MongoDB when connected, or generated locally in fallback mode.
- Category management is intentionally kept simple as a free-text field.
- Local fallback mode is provided so the UI remains usable if MongoDB is not available.

## Future Improvements

- Add authentication and role-based access control
- Add supplier and movement history collections
- Add pagination and server-side filtering
- Add export to CSV/PDF
- Add audit logging for inventory changes
