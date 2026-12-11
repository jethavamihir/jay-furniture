# Jay Furniture — Premium Modular Furniture E-Commerce & WhatsApp Ordering Platform

A complete, production-ready full-stack modular furniture catalog and WhatsApp multi-order ordering platform crafted with a high-end cinematic showroom design. Built with **React.js (Vite)**, **Tailwind CSS**, **Node.js (Express)**, and a normalized **MySQL 8+** database compatible with **MySQL Workbench**.

---

## 🌟 Key Highlights & Features

- **Cinematic Luxury UI/UX**: Warm Ivory, Deep Charcoal, Rich Walnut, and Champagne Gold color palette with Playfair Display typography and fluid Framer Motion micro-interactions.
- **Multi-Product Order Selection**:
  - Checkbox selection `[✓]` across every product card and details page.
  - Floating sticky bottom order dock with live count and estimated total calculation.
  - Slide-over order drawer with item thumbnails, `+`/`-` quantity controls, and delete/clear actions.
  - State persisted across page navigation and browser refreshes using `localStorage`.
  - Batch "Select All Visible" functionality on product grids.
- **Intelligent WhatsApp Ordering Flow**:
  - Customer contact modal (Full Name, 10-digit Indian Mobile Number, City, Address, and Customization notes) before opening WhatsApp.
  - Input validation and sanitization.
  - **ACID Transaction Order Storage**: Automatically persists the order enquiry and line items into MySQL (`enquiries` and `enquiry_items`) using database transactions prior to WhatsApp launch.
  - Dynamic URL-encoded WhatsApp message generation with full SKU breakdowns, formatted Indian Rupee (INR) totals, and recipient configuration.
- **Rich 8-Category Furniture Catalog**:
  - Living Room, Bedroom, Dining, Office, Storage, TV Units, Modular Kitchen, Custom Furniture.
  - 32+ realistic handcrafted sample furniture products with unique SKUs, detailed specifications, dimensions, materials, and multiple image gallery angles.
- **Live Search, Multi-Filter & Sorting**:
  - Search by keyword, title, material, and SKU.
  - Filter by category, material, maximum price slider, and showroom availability.
  - Sort by Featured, Price Low→High, Price High→Low, Newest, and Alphabetical.
  - Responsive pagination.
- **No Customer/Employee Login Required**: Frictionless guest ordering directly to WhatsApp without cumbersome authentication barriers.
- **Robust Security & Architecture**:
  - Helmet security headers, CORS protection, express-rate-limit, input sanitization, parameterized SQL queries via `mysql2/promise`.
  - Clean 4-tier backend architecture: Routes → Controllers → Services → Database Repository.
  - Standardized JSON responses with strict zero leakage of internal SQL errors or server paths.
  - Resilient offline fallback catalog mode for seamless local previews.

---

## 🏗️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite | High-performance Single Page Application |
| **Styling** | Tailwind CSS | Luxury design system & responsive layout tokens |
| **Icons & Motion** | Lucide React, Framer Motion | Smooth showroom micro-interactions |
| **Routing** | React Router v6 | Client-side routing with clean URL slugs |
| **HTTP Client** | Axios | REST API integration with timeout & fallback |
| **Backend** | Node.js, Express.js | Modular REST API server |
| **Database** | MySQL 8.0+ / MySQL Workbench | Normalized 3NF relational schema with ACID transactions |
| **DB Driver** | `mysql2/promise` | Connection pooling & parameterized queries |
| **Security** | Helmet, CORS, Rate-Limit | Production-grade baseline API security |

---

## 📁 Project Structure

```
jay-furniture/
├── package.json                   # Root orchestrator (concurrent dev runner)
├── .gitignore                     # Git ignore definitions
├── README.md                      # Comprehensive documentation & setup manual
│
├── database/
│   └── database.sql               # Production MySQL 8 schema, indexes & 32+ seed records
│
├── server/                        # Express.js REST API Server
│   ├── package.json
│   ├── server.js                  # HTTP server & graceful shutdown entrypoint
│   ├── .env.example               # Backend environment template
│   ├── .env                       # Active backend configuration
│   └── src/
│       ├── app.js                 # Express middleware & route mounts
│       ├── config/
│       │   ├── db.js              # MySQL connection pool & transaction manager
│       │   └── env.js             # Environment parser
│       ├── controllers/           # Request handlers (Category, Product, Enquiry)
│       ├── services/              # Business logic & database operations
│       ├── routes/                # REST endpoints
│       ├── middleware/            # ErrorHandler, NotFound, RateLimiter
│       ├── validators/            # Input validation schemas
│       ├── utils/                 # Structured Logger & API Response helpers
│       └── data/                  # Fallback seed data
│
└── client/                        # React + Vite Frontend
    ├── package.json
    ├── vite.config.js             # Vite configuration with backend proxy
    ├── tailwind.config.js         # Custom luxury color tokens & fonts
    ├── postcss.config.js
    ├── index.html                 # Google Fonts & SEO Open Graph metadata
    ├── .env.example               # Frontend environment template
    ├── .env                       # Active frontend configuration
    ├── public/
    │   ├── robots.txt
    │   └── sitemap.xml
    └── src/
        ├── main.jsx               # React DOM entry
        ├── App.jsx                # Router & Provider wrapper
        ├── index.css              # Custom scrollbars, glassmorphism & typography
        ├── components/            # Reusable modular UI components
        │   ├── Navbar/
        │   ├── Footer/
        │   ├── Hero/
        │   ├── ProductCard/
        │   ├── ProductGrid/
        │   ├── ProductFilter/
        │   ├── ProductGallery/
        │   ├── OrderSelection/    # Dock & Slide-over Drawer
        │   ├── WhatsAppModal/     # Customer Details & WhatsApp Launcher
        │   ├── CategoryCard/
        │   ├── Loading/           # Skeleton loaders
        │   ├── ErrorState/
        │   └── Toast/             # Interactive feedback notifications
        ├── pages/                 # Full Page Views (Home, Products, Details, Category, About, Contact, Privacy, Terms)
        ├── context/               # OrderSelectionContext with localStorage persistence
        ├── services/              # Axios API Client
        ├── utils/                 # WhatsApp builder, INR Currency, Validation
        └── data/                  # Client-side fallback catalog
```

---

## ⚙️ Prerequisites

Ensure the following are installed on your workstation:
1. **Node.js**: v18.0.0 or higher (v20+ recommended)
2. **npm**: v9.0.0 or higher
3. **MySQL Server**: v8.0 or higher
4. **MySQL Workbench** (or any MySQL GUI client)

---

## 🗄️ MySQL Workbench Database Setup Guide

1. Open **MySQL Workbench**.
2. Connect to your local MySQL connection (e.g., `localhost:3306` with user `root`).
3. Click **File → Open SQL Script...** (or press `Ctrl + Shift + O`).
4. Select the file located at:
   ```
   jay-furniture/database/database.sql
   ```
5. Click the **Execute (⚡ Lightning Bolt)** icon to run the complete script.
6. Verify the imported schema in the SQL query tab:
   ```sql
   SHOW DATABASES;
   USE jay_furniture;
   SHOW TABLES;
   SELECT COUNT(*) AS total_products FROM products;
   ```
   *You should see 6 tables (`categories`, `products`, `product_images`, `product_specifications`, `enquiries`, `enquiry_items`) and 32 initial seed products.*

---

## 🚀 Quick Start & Installation

### Step 1: Install Dependencies
From the root `jay-furniture` folder:
```bash
# Install root, server, and client dependencies simultaneously
npm run install:all
```
*(Or install individually: `npm install`, `cd server && npm install`, `cd ../client && npm install`)*

### Step 2: Configure Environment Variables
- **Backend**: Verify `server/.env` contains your MySQL credentials:
  ```env
  PORT=5000
  NODE_ENV=development
  DB_HOST=localhost
  DB_PORT=3306
  DB_USER=root
  DB_PASSWORD=your_mysql_password
  DB_NAME=jay_furniture
  CLIENT_URL=http://localhost:5173
  WHATSAPP_NUMBER=919876543210
  ```
- **Frontend**: Check `client/.env`:
  ```env
  VITE_API_BASE_URL=http://localhost:5000/api
  VITE_WHATSAPP_NUMBER=919876543210
  ```

### Step 3: Run Development Servers
From the root folder, launch both frontend and backend concurrently:
```bash
npm run dev
```

- **Frontend Client**: [http://localhost:5173](http://localhost:5173)
- **Backend REST API**: [http://localhost:5000/api](http://localhost:5000/api)
- **API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 📱 WhatsApp Multi-Product Ordering Workflow

1. Customer browses any category or search filter on `/products`.
2. Customer selects multiple products (e.g. *Milano Modular Velvet Sectional*, *Calacatta Marble Coffee Table*, *Windsor King Bed*).
3. The floating bottom order dock displays item counts and real-time INR totals.
4. Customer clicks **"Order Selected Items on WhatsApp"**.
5. An elegant modal prompts for Name, 10-digit Indian Mobile Number, City, and Customization Notes.
6. Upon validation:
   - The enquiry and item lines are saved to MySQL via an atomic transaction (`POST /api/enquiries`).
   - The pre-formatted WhatsApp message is URL-encoded.
   - WhatsApp Web/App opens automatically at `https://wa.me/91XXXXXXXXXX?text=...`.

---

## 📡 REST API Documentation

### Categories
- `GET /api/categories` — List all active furniture categories.
- `GET /api/categories/:slug` — Retrieve single category details.

### Products
- `GET /api/products` — Paginated catalog with live filters:
  - Query parameters: `page`, `limit`, `sort`, `search`, `category`, `material`, `color`, `minPrice`, `maxPrice`, `stockStatus`.
- `GET /api/products/featured` — Fetch showroom featured products.
- `GET /api/products/search?q=query` — Search products by keyword.
- `GET /api/products/category/:slug` — Retrieve products under a specific category.
- `GET /api/products/:slug` — Full product details with gallery images and specifications.

### Enquiries & Orders
- `POST /api/enquiries` — Register customer order enquiry (Rate limited).
  ```json
  {
    "name": "Mihir Sharma",
    "phone": "9876543210",
    "email": "mihir@example.com",
    "city": "Mumbai",
    "address": "Bandra West",
    "message": "Looking for custom walnut finish.",
    "enquiryType": "whatsapp_order",
    "items": [
      {
        "productId": 1,
        "productName": "Milano Modular Velvet Sectional",
        "sku": "JF-SOF-001",
        "quantity": 1,
        "price": 78500,
        "variantInfo": "Deep Charcoal"
      }
    ]
  }
  ```

---

## 🧪 Testing & Verification

- **Backend Health Check**:
  ```bash
  curl http://localhost:5000/api/health
  ```
- **Frontend Production Build**:
  ```bash
  npm run build:client
  ```

---

## 🛡️ Baseline Security Implementations

1. **Helmet**: Protects against cross-site scripting and sniff attacks.
2. **CORS**: Whitelists frontend origins while preventing unauthorized domain access.
3. **Rate Limiting**: Defends endpoints against brute force and automated spam submissions.
4. **Parameterized SQL**: All MySQL queries utilize `?` placeholders via `mysql2/promise` to prevent SQL Injection.
5. **No Secret Leakage**: Zero database credentials, stack traces, or sensitive environment tokens are exposed to frontend clients.

---

## 📄 License & Attribution

Designed and developed for **Jay Furniture**. Crafted for modern living and timeless spaces.
#   j a y - f u r n i t u r e  
 