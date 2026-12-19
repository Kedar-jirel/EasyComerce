/**
 * Standalone LogyCommerce Backend Seed Script
 *
 * IMPORTANT:
 * - This script is for populating your backend database via its REST API.
 * - It is NEVER imported by the Next.js frontend.
 * - Replace placeholder passwords in seed-data.json (or via env vars) before running.
 *
 * Usage:
 *   API_URL=http://localhost:5001/api ADMIN_EMAIL=admin@logycommerce.local ADMIN_PASSWORD=... node backend-seed/seed.js
 */

const fs = require('fs');
const path = require('path');

const API_URL = (process.env.API_URL || 'http://localhost:5001/api').replace(/\/$/, '');
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || '';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

const seedPath = path.join(__dirname, 'seed-data.json');
const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

async function request(endpoint, method = 'GET', body = undefined, token = '') {
  const headers = {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = text;
  }

  if (!res.ok) {
    throw new Error(`${method} ${endpoint} failed (${res.status}): ${JSON.stringify(json)}`);
  }
  return json;
}

async function run() {
  console.log(`Seeding backend at ${API_URL}...`);

  let token = '';

  // 1. Register users (skip if already registered)
  for (const user of seedData.users) {
    try {
      const res = await request('/users/register', 'POST', user);
      console.log(`  [+] User registered: ${user.email}`);
      if (user.role === 'admin' && res?.data?.accessToken) {
        token = res.data.accessToken;
      }
    } catch (err) {
      console.log(`  [~] Skipped user ${user.email}: ${err.message}`);
    }
  }

  // 2. Login as admin if token wasn't returned on registration
  if (!token && ADMIN_EMAIL && ADMIN_PASSWORD) {
    const loginRes = await request('/users/login', 'POST', {
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
    });
    token = loginRes?.data?.accessToken || '';
    console.log('  [+] Logged in as admin');
  }

  // 3. Seed products
  for (const product of seedData.products) {
    try {
      await request('/products/', 'POST', product, token);
      console.log(`  [+] Product added: ${product.name}`);
    } catch (err) {
      console.log(`  [~] Skipped product ${product.name}: ${err.message}`);
    }
  }

  // 4. Seed banners
  for (const banner of seedData.banners) {
    try {
      await request('/banners/add', 'POST', banner, token);
      console.log(`  [+] Banner added: ${banner.title}`);
    } catch (err) {
      console.log(`  [~] Skipped banner ${banner.title}: ${err.message}`);
    }
  }

  // 5. Seed sliders
  for (const slider of seedData.sliders) {
    try {
      await request('/sliders/add', 'POST', slider, token);
      console.log(`  [+] Slider added: ${slider.category}`);
    } catch (err) {
      console.log(`  [~] Skipped slider ${slider.category}: ${err.message}`);
    }
  }

  console.log('Seed script finished. Sample orders & ratings in seed-data.json can be imported directly into your backend DB seeder.');
}

run().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
