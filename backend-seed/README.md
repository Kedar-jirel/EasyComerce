# Backend Database Seed Files

These files are strictly for populating your **backend database** and are **never imported by the frontend app**.

## Contents
- `seed-data.json` — Sample accounts (1 admin, 3 customers), 12 products priced in Nepalese Rupees (`Rs.`) across all 8 categories, 4 banners, 4 sliders, 4 sample orders (`New`, `On delivery`, `Completed`, `Canceled`), and 3 sample ratings.
- `seed.js` — Standalone Node.js script that posts accounts, products, banners, and sliders to your live backend API (`API_URL`).

## How to Run
1. Update the placeholder passwords in `seed-data.json` before seeding a real database (ensure your backend hashes passwords with bcrypt/argon2).
2. Make sure your backend is running (default `http://localhost:5001/api`), then run:

```bash
API_URL=http://localhost:5001/api node backend-seed/seed.js
```

If the admin user already exists, supply credentials so protected routes receive a Bearer token:

```bash
API_URL=http://localhost:5001/api ADMIN_EMAIL=admin@logycommerce.local ADMIN_PASSWORD=your_password node backend-seed/seed.js
```

## Expected Backend Endpoint Contract
- **Auth**: `POST /users/login`, `POST /users/register`, `POST /users/forgot-password` (optional reset endpoint)
- **Users**: `GET /users` (returns array or `{ data: User[] }`)
- **Products**: `GET /products`, `GET /products/:id`, `GET /products/trending-products?category=`, `GET /products/for-you-products?category=`, `POST /products/`, `PUT /products/:id`, `DELETE /products/:id`
- **Banners**: `POST /banners`, `POST /banners/add`, `POST /banners/add/:id`, `DELETE /banners/:id`
- **Sliders**: `POST /sliders`, `POST /sliders/add`, `POST /sliders/update/:id`, `DELETE /sliders/:id`
- **Cart & Checkout**: `GET /cart`, `POST /cart/add`, `PUT /cart/:productId`, `DELETE /cart/:productId`, `POST /cart/checkoutOrder`
- **Orders**: `POST /orders` (`{ type }`), `PUT /orders/:orderId` (`{ status_type }`) — include `createdAt` ISO timestamps so the Admin Dashboard revenue chart populates by date
- **Ratings**: `GET /ratings/:productId`, `POST /ratings/add`
- **Payments**: `POST /payments/create-payment-intent`

## Notes
- Product images in `seed-data.json` use `/background.png` as a safe local default; swap them with your hosted CDN or uploaded product image URLs inside your backend.
- Import `sampleOrders` and `sampleRatings` directly through your backend ORM/DB seeder so `createdAt` timestamps and foreign keys link to your real user and product IDs.
