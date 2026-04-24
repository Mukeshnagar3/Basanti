# BASANTI React — Deploy to Vercel + Shopify Setup

## 1. Deploy to Vercel

### Option A — Vercel CLI
```bash
cd basanti-react
npm i -g vercel
vercel
```
Follow the prompts. The `vercel.json` is already configured.

### Option B — Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. Vercel auto-detects Vite. Click Deploy.

---

## 2. Connect Shopify (Storefront API)

### Step 1 — Create a Storefront API token
1. Shopify Admin → **Apps** → **Develop apps**
2. Create a new app → **Configure Storefront API scopes**
3. Enable: `unauthenticated_read_products`, `unauthenticated_write_checkouts`
4. Copy the **Storefront API access token**

### Step 2 — Set environment variables
**Local (.env.local):**
```
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=your_token_here
```

**Vercel Dashboard:**
- Project Settings → Environment Variables
- Add the same two vars above

### Step 3 — Sync products (optional)
The site ships with 6 demo products (`src/data/products.js`).
To pull live products from Shopify, call `fetchShopifyProducts()` from `src/shopify/client.js`
and merge/replace the demo data in your components.

---

## 3. Local Development

```bash
cd basanti-react
npm install
npm run dev
```
Open http://localhost:5173

---

## 4. Project Structure

```
basanti-react/
├── public/             ← Static assets (images, videos)
│   └── images/
├── src/
│   ├── components/     ← All UI components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Products.jsx
│   │   ├── ProductCard.jsx
│   │   ├── About.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── CollectionsPage.jsx
│   │   ├── DetailPage.jsx
│   │   └── Viewer3D.jsx   ← Three.js 3D viewer (lazy loaded)
│   ├── context/
│   │   └── AppContext.jsx  ← Page routing state
│   ├── data/
│   │   └── products.js     ← Product catalog + testimonials
│   ├── hooks/
│   │   └── useScrollEffects.js  ← Scroll-scrubbed videos, parallax
│   ├── shopify/
│   │   └── client.js       ← Shopify Storefront API helpers
│   ├── style.css           ← Original CSS (unchanged)
│   ├── App.jsx
│   └── main.jsx
├── vercel.json
└── .env.example
```
