<h1 align="center">
  Finance Data Processing & Access Control Platform
</h1>

<p align="center">
  A robust, full-stack financial application orchestrated by the <strong>MERN Stack (MongoDB, Express, React, Node.js)</strong>. Built with a focus on deep backend role-based access control (RBAC), secure data ingestion, and a visually stunning React dashboard.
</p>

---

## 🌟 Core Feature Highlights

### 1. Robust Role-Based Access Control (RBAC)
State-of-the-art secure routing leveraging JWT (`JSON Web Tokens`). The system inherently guards boundaries utilizing three tightly scoped roles mapping directly from database middleware out to the frontend interface components:
- **Viewer**: General user baseline. Restricted to browsing non-sensitive aggregation summaries and scanning basic transaction listings.
- **Analyst**: Escalated data-mining privileges. They gain access to MongoDB Aggregation endpoints rendering deep monthly trends and grouped categorical charts.
- **Admin**: Absolute control. The only authority permitted to manipulate the ledger (`CREATE`/`UPDATE`/`DELETE` transactions), and execute full CRUD operations over other users' profiles via secure endpoint interceptors.

### 2. High-Performance Dashboard Analytics
Bypassing traditionally sluggish arrays, this backend calculates analytics straight from the Database engine! The **MongoDB Aggregation Pipeline** naturally processes massive data subsets in milliseconds—isolating specific `$group` sets across dates/categories and generating clean pipelines consumed directly by interactive `Chart.js` visual components on the frontend.

### 3. Bulletproof Security Architecture
- Built-in **Soft Delete**: Deletions flag records as `isDeleted: true` completely obscuring them from `GET` lists while maintaining immutable ledger footprints avoiding database catastrophes.
- **Rate Limiting**: Defends explicitly against Brute Force Auth attacks by tightly capping consecutive hits directly targeting the login/registration pathways (via `express-rate-limit`).
- **Data Encapsulation**: Passwords heavily salted and hashed pre-save using `Bcrypt`.
- Strict schema adherence preventing payload poisoning via comprehensive array checks powered by `express-validator`.

### 4. Advanced Data Searching & Caching
Engineered with heavy payloads in mind. Native Database **Pagination** chunks request bounds intelligently, while fully debounced custom keyword-mapping filters allow instant location of specific transactions relying on free-text combinations searching notes/categories natively.

### 5. Premium "Glassmorphism" Custom Interface
Breaking free from raw-utility CSS (like Tailwind), the client utilizes a 100% tailor-made styling engine encapsulating gorgeous deep-dark palettes, translucent backdrop-filters, subtle element tracking micro-animations, and fluid interactive forms that natively match system routing-guards.

---

## 📂 Architecture Overview

The system strictly adheres to the principle of Separation of Concerns bridging two unique servers:

```text
finance-platform/
├── backend/                   # ⚙️ Node.js + Express API Layer
│   ├── src/
│   │   ├── controllers/       # Route action execution & IO
│   │   ├── middleware/        # JWT verifications & Error capturing
│   │   ├── models/            # Mongoose Schemas (User & Transaction)
│   │   ├── routes/            # Verb declarations mapping endpoints
│   │   ├── services/          # Distinct business logic (Aggregations)
│   │   └── seed.js            # Mock data injector
│   ├── .env                   # Configuration boundaries (PORT, JWT Keys)
│   └── server.js              # Server bootstrapper & configuration integration
│
└── frontend/                  # 🖥️ React + Vite Client Layer
    ├── src/
    │   ├── components/        # Isolated modular fragments (Sidebar, Cards)
    │   ├── context/           # AuthContext managing Global React State
    │   ├── pages/             # Route-level views (Dashboard, Ledger)
    │   ├── services/          # API Axios interceptor (Auto JWT injection)
    │   └── index.css          # Custom Design layout bindings
    └── vite.config.js         # Bundler instructions
```

---

## 🚀 Setup & Launch Instructions

To launch the integrated platform locally on your machine, you must run both the API Server and the Client Web App. (Requires Node.js `v20+` and an active matching `MongoDB` connection port).

### Backend Server Initialization
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies (Mongoose, Express, JWT tools):
   ```bash
   npm install
   ```
3. Set your Local Environment configuration variables up via `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/finance_db
   JWT_SECRET=your_hyper_secure_secret_key
   JWT_EXPIRES_IN=7d
   ADMIN_SEED_EMAIL=admin@finance.com
   ADMIN_SEED_PASSWORD=Admin@1234
   ```
4. **Seed the database.** Run the custom payload generator to create the foundational Admin profile and populate complex dummy data spanning multiple months:
   ```bash
   node src/seed.js
   ```
5. Spin up the API routing server:
   ```bash
   node server.js
   ```
   > Assuming perfection, the terminal will report connection stability to Port 5000 and the standard MongoDB URI.

### Frontend Application Execution
1. Open a new, isolated terminal instance and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the React packages alongside chart integrations:
   ```bash
   npm install
   ```
3. Boot the lightning-fast Vite developer server:
   ```bash
   npm run dev
   ```

### 🔓 Immediate Usage
The platform allows you to access it locally over **`http://localhost:5173`**.
For immediate administrator access allowing cross-domain routing verification alongside modal creations or deletions: log in directly utilizing the generated seed credentials (`admin@finance.com` // `Admin@1234`).
