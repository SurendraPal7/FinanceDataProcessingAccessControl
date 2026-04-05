# Finance Data Processing and Access Control Backend

This is a comprehensive RESTful API built with **Node.js, Express, and MongoDB (Mongoose)** for managing finance data.
It handles user management, a custom roles/permissions matrix (`admin`, `analyst`, `viewer`), and tracks income/expense transactions.

## Features & Enhancements Included
- **Authentication & Authorization** (JWT via Bearer token, bcrypt hashing, User Role Matrix).
- **Pagination & Sorting** on transaction queries.
- **Search capabilities** within transactions.
- **Soft Delete** implemented for Users and Transactions.
- **Advanced Aggregation Pipelines** via MongoDB for real-time finance dashboard insights.
- **Security**: Rate-limiting for auth routes (10 req/15 min) and request logging globally via Morgan.
- **Validation**: Strict schema validation using `express-validator` and `mongoose`.

---

## Setup & Run Instructions

### 1. Requirements
- Node.js (v14 or higher recommended)
- MongoDB (running locally on `localhost:27017` or use an external URI)

### 2. Environment Configuration
Create a `.env` file at the roots (or use `.env.example` as a template):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/finance_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
ADMIN_SEED_EMAIL=admin@finance.com
ADMIN_SEED_PASSWORD=Admin@1234
```

### 3. Installation
Install project dependencies:
```bash
npm install
```

### 4. Database Seeding
To initialize the database with an Admin user and 15 dummy transactions:
```bash
node src/seed.js
```

### 5. Start Server
Run the application in development mode:
```bash
node server.js
```
The server will start on `http://localhost:5000`.

---

## Technical Architecture

- `src/controllers/` - Route handlers with core business logic calling services or querying models.
- `src/models/` - Mongoose schemas handling validation and DB hooks (e.g. password hashing).
- `src/routes/` - Express Router mappings with assigned middleware guards.
- `src/services/` - Reusable logic isolating complex pipelines (e.g. the Dashboard Analytics).
- `src/middleware/` - JWT verification, Role protection, error encapsulation, payload validation.
- `src/utils/` - Global constants and `catchAsync` wrappers avoiding try-catch duplication.

---

## API Reference

### Auth Endpoint (`/api/auth`)
| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| POST | `/register` | Public | Create an account (defaults to `viewer`) |
| POST | `/login` | Public | Login and receive a JWT |
| GET | `/me` | `Any Authenticated` | Get the logged-in user profile |

### User Endpoint (`/api/users`)
| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| GET | `/` | `admin` | List all users |
| GET | `/:id` | `admin` | Get a specific user |
| PUT | `/:id` | `admin` | Update user data/role/status |
| DELETE | `/:id` | `admin` | Deactivate/soft-delete a user |

### Transaction Endpoint (`/api/transactions`)
| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| GET | `/` | `Any Authenticated` | Get paginated, filterable transactions (`?type=...&category=...&search=...`) |
| GET | `/:id` | `Any Authenticated` | Get single transaction |
| POST | `/` | `admin` | Create a transaction |
| PUT | `/:id` | `admin` | Update transaction details |
| DELETE | `/:id` | `admin` | Soft delete a transaction |

### Dashboard Endpoint (`/api/dashboard`)
| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| GET | `/summary` | `Any Authenticated` | Income vs Expenses and net balance |
| GET | `/recent` | `Any Authenticated` | Last 10 valid transactions |
| GET | `/categories` | `admin`, `analyst` | Analytics for categories total value |
| GET | `/trends` | `admin`, `analyst` | Monthly breakdown trend line data |

---

## Example Usage

**Login & Get Token Payload Example:**
```json
{
  "email": "admin@finance.com",
  "password": "Admin@1234"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "64abcd...",
    "name": "System Admin",
    "email": "admin@finance.com",
    "role": "admin",
    "token": "eYJhbGciOiJIUzI1NiIs..."
  }
}
```

## Security & RBAC Configuration
- A robust Roles Matrix prevents data mutations by any external party not assigned `admin`. `Analyst` users are limited strictly to dashboard analytics reads, while standard `Viewers` can only check simple summaries and their transaction list. Standard registration caps signees at `viewer`.
