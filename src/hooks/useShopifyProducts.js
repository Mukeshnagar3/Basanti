import { useState, useEffect } from 'react';
import { fetchShopifyProducts } from '../shopify/client';
import { PRODUCTS } from '../data/products';

const SHOPIFY_ENABLED = !!(
  import.meta.env.VITE_SHOPIFY_STORE_DOMAIN &&
  import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN
);

/* Merges Shopify variant IDs into local products by matching title */
function mergeVariantIds(localProducts, shopifyNodes) {
  return localProducts.map(p => {
    const match = shopifyNodes.find(n =>
      n.title.toLowerCase().includes(p.name.toLowerCase().split(' ')[0]) ||
      p.name.toLowerCase().includes(n.title.toLowerCase().split(' ')[0])
    );
    if (!match) return p;
    const variantId = match.variants?.edges?.[0]?.node?.id ?? null;
    const shopifyPrice = match.priceRange?.minVariantPrice?.amount;
    return {
      ...p,
      variantId,
      price: shopifyPrice ? Math.round(parseFloat(shopifyPrice)) : p.price,
      inStock: match.variants?.edges?.[0]?.node?.availableForSale ?? true,
    };
  });
}

export function useShopifyProducts() {
  const [products, setProducts] = useState(PRODUCTS);
  const [loading, setLoading] = useState(SHOPIFY_ENABLED);

  useEffect(() => {
    if (!SHOPIFY_ENABLED) return;
    fetchShopifyProducts().then(nodes => {
      if (nodes && nodes.length > 0) {
        setProducts(prev => mergeVariantIds(prev, nodes));
      }
    }).finally(() => setLoading(false));
  }, []);

  return { products, loading };
}
