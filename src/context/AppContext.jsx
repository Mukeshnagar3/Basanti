import { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { fetchShopifyProducts } from '../shopify/client';

const AppContext = createContext(null);

const SHOPIFY_ENABLED = !!(
  import.meta.env.VITE_SHOPIFY_STORE_DOMAIN &&
  import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN
);

function mergeVariantIds(localProducts, shopifyNodes) {
  return localProducts.map(p => {
    const match = shopifyNodes.find(n =>
      n.title.toLowerCase().includes(p.name.toLowerCase().split(' ')[0]) ||
      p.name.toLowerCase().includes(n.title.toLowerCase().split(' ')[0])
    );
    if (!match) return p;
    return {
      ...p,
      variantId: match.variants?.edges?.[0]?.node?.id ?? null,
      price: match.priceRange?.minVariantPrice?.amount
        ? Math.round(parseFloat(match.priceRange.minVariantPrice.amount))
        : p.price,
      inStock: match.variants?.edges?.[0]?.node?.availableForSale ?? true,
    };
  });
}

export function AppProvider({ children }) {
  const [page, setPage] = useState('home'); // 'home' | 'collections' | 'detail'
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [products, setProducts] = useState(PRODUCTS);

  useEffect(() => {
    if (!SHOPIFY_ENABLED) return;
    fetchShopifyProducts().then(nodes => {
      if (nodes?.length) setProducts(mergeVariantIds(PRODUCTS, nodes));
    });
  }, []);

  function showPage(p, productId) {
    setPage(p);
    if (productId) setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: p === 'home' ? 'smooth' : 'auto' });
  }

  function goHomeSection(sectionId) {
    setPage('home');
    setSelectedProductId(null);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }

  return (
    <AppContext.Provider value={{ page, selectedProductId, showPage, goHomeSection, products }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
