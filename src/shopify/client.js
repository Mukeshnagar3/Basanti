/* Shopify Storefront API client
 * Set these env vars in Vercel dashboard and .env.local:
 *   VITE_SHOPIFY_STORE_DOMAIN  = your-store.myshopify.com
 *   VITE_SHOPIFY_STOREFRONT_TOKEN = your_storefront_access_token
 */

const DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
const API_URL = `https://${DOMAIN}/api/2024-01/graphql.json`;

async function shopifyFetch(query, variables = {}) {
  if (!DOMAIN || !TOKEN) return null;
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });
  const { data, errors } = await res.json();
  if (errors) { console.error('Shopify errors:', errors); return null; }
  return data;
}

/* Fetch all products from Shopify */
export async function fetchShopifyProducts() {
  const data = await shopifyFetch(`
    {
      products(first: 20) {
        edges {
          node {
            id
            title
            description
            handle
            tags
            priceRange { minVariantPrice { amount currencyCode } }
            compareAtPriceRange { minVariantPrice { amount } }
            images(first: 5) { edges { node { url altText } } }
            variants(first: 1) { edges { node { id availableForSale } } }
          }
        }
      }
    }
  `);
  return data?.products?.edges?.map(e => e.node) ?? [];
}

/* Create a Shopify checkout with one line item */
export async function createCheckout(variantId, quantity) {
  const data = await shopifyFetch(`
    mutation($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout { webUrl }
        checkoutUserErrors { message }
      }
    }
  `, {
    input: {
      lineItems: [{ variantId, quantity }]
    }
  });
  return data?.checkoutCreate?.checkout?.webUrl ?? null;
}

/* Create a Shopify cart from multiple line items and return checkout URL */
export async function createCartFromItems(items) {
  const lines = items.map(i => ({
    merchandiseId: i.variantId,
    quantity: i.qty,
  }));
  const data = await shopifyFetch(`
    mutation($input: CartInput!) {
      cartCreate(input: $input) {
        cart { id checkoutUrl }
        userErrors { field message }
      }
    }
  `, { input: { lines } });
  return data?.cartCreate?.cart?.checkoutUrl ?? null;
}

/* Add to cart (Shopify Cart API — single item) */
export async function createCart(variantId, quantity) {
  const data = await shopifyFetch(`
    mutation($input: CartInput!) {
      cartCreate(input: $input) {
        cart { id checkoutUrl }
      }
    }
  `, {
    input: {
      lines: [{ merchandiseId: variantId, quantity }]
    }
  });
  return data?.cartCreate?.cart ?? null;
}
