# Inventory Management System

This project is a full MERN stack inventory manager for tracking products, stock levels, and low-stock items with a simple CRUD workflow.

## Tech Stack

- MongoDB with Mongoose
- Express.js and Node.js
- React 18 with Vite
- Axios for API calls
- Bootstrap and custom CSS for the UI

## Project Structure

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
    pages/
    services/
    App.js
```

## Features

- Add, update, delete, and list products
- Search by product name
- Filter by category
- Highlight low-stock products where quantity is less than or equal to minStock
- Loading and empty states in the UI
- RESTful backend API with error handling

## API Endpoints

- `POST /products` adds a product
- `GET /products` returns all products
- `PUT /products/:id` updates a product
- `DELETE /products/:id` deletes a product
- `GET /products/low-stock` returns products where quantity <= minStock

## Data Model

Each product contains:

- `id`
- `name`
- `category`
- `price`
- `quantity`
- `minStock`
- `createdAt`

## Setup Instructions

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Configure backend environment

Copy `backend/.env.example` to `.env` and set your MongoDB connection string.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/inventory_management
NODE_ENV=development
```

### 3. Start the backend

```bash
npm run dev
```

### 4. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 5. Configure frontend environment

Copy `frontend/.env.example` to `.env` and verify the API URL.

```env
VITE_API_URL=http://localhost:5000
```

### 6. Start the frontend

```bash
npm run dev
```

## Assumptions

- The backend runs on port `5000` by default.
- MongoDB is available locally or through a hosted connection string.
- Product names and categories are stored as free-text fields.

## Future Improvements

- Add authentication and role-based access control
- Add pagination and sorting
- Add product images and supplier tracking
- Add dashboard charts for inventory insights
- Add automated tests for backend and frontend
