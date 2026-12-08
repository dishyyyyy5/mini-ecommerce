# Velora — Mini E-Commerce Website

A full-stack mini e-commerce application with a customer storefront, a JWT-protected admin panel, and an Express + TypeScript REST API backed by MongoDB.

## Features

- **Customer Storefront**:
  - Home page (`/`) with hero section, category links, and featured products
  - Product catalog (`/products`) with URL-synced search, category filter, min/max price range, sorting, and pagination
  - Product detail page (`/products/[slug]`) with stock availability and add-to-cart
  - Persistent shopping cart (`/cart`) with quantity controls and subtotal calculation
  - Validated checkout (`/checkout`) with atomic stock reservation and order confirmation (`/order-success`)
- **Admin Panel**:
  - JWT-authenticated login (`/admin/login`) and protected dashboard (`/admin`)
  - Searchable, paginated product management (`/admin/products`, `/admin/products/new`, `/admin/products/[id]/edit`)
  - Order management (`/admin/orders`, `/admin/orders/[id]`) with status filtering and optimistic status updates

## Technology Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Server/API State**: TanStack Query (`@tanstack/react-query`)
- **Client-Only State**: Redux Toolkit + Redux Persist (`cart` and `ui` slices)
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB + Mongoose
- **Validation**: Zod (frontend and backend)
- **Authentication**: JWT (`jsonwebtoken`) + `bcryptjs`

## Prerequisites

- Node.js (v20+ recommended)
- npm
- MongoDB (local MongoDB Community or MongoDB Atlas)

## Environment Variables

### `backend/.env`
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mini_ecommerce
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:3000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ChangeThisPassword123!
```

### `frontend/.env.local`
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Installation & Running Locally

### 1. Backend
```bash
cd backend
npm install
npm run seed   # Seeds admin account, 4 categories, and 10 products
npm run dev    # Starts API at http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev    # Starts Next.js app at http://localhost:3000
```

### Seeded Admin Login
- URL: `http://localhost:3000/admin/login`
- Email: `admin@example.com` (or `ADMIN_EMAIL` from `backend/.env`)
- Password: `ChangeThisPassword123!` (or `ADMIN_PASSWORD` from `backend/.env`)

## Folder Structure

```text
mini-ecommerce/
├── backend/
│   └── src/
│       ├── config/db.ts
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── seed/seed.ts
│       ├── services/
│       ├── utils/
│       ├── validators/
│       └── server.ts
└── frontend/
    └── src/
        ├── app/
        ├── components/
        ├── lib/
        ├── store/
        └── types/
```

## API Endpoints

| Method & Endpoint | Access | Purpose |
|---|---|---|
| `GET /api/health` | Public | Health check |
| `POST /api/auth/login` | Public | Admin login; returns JWT |
| `GET /api/categories` | Public | List seeded categories |
| `GET /api/products` | Public | List products with search, filter, sort, pagination |
| `GET /api/products/:slug` | Public | Get product by slug or ID |
| `POST /api/products` | Admin | Create product |
| `PUT /api/products/:id` | Admin | Update product |
| `DELETE /api/products/:id` | Admin | Delete product |
| `POST /api/orders` | Public | Validate checkout, reserve stock, create order |
| `GET /api/orders` | Admin | List orders (optional `?status=`) |
| `GET /api/orders/:id` | Admin | Get order detail |
| `PATCH /api/orders/:id/status` | Admin | Update order status |

## State Management & Database Design

- **TanStack Query** owns all server/API data (products, categories, orders, admin mutations) with automatic cache invalidation and optimistic updates (with rollback on error) for order status changes.
- **Redux Toolkit + Redux Persist** owns browser-only state: the persisted shopping cart (`cartSlice`) and UI drawer/menu state (`uiSlice`).
- **Atomic Stock Reservation**: Order creation uses conditional MongoDB `findOneAndUpdate` (`stock: { $gte: quantity }`) per item and rolls back any already-reserved items if a subsequent item lacks sufficient stock, preventing overselling under concurrent requests.
