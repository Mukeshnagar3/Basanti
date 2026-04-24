import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { createCartFromItems } from '../shopify/client';

const SHOPIFY_ENABLED = !!(
  import.meta.env.VITE_SHOPIFY_STORE_DOMAIN &&
  import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN
);

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, clearCart, totalItems, totalPrice } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);

  const waCheckoutUrl = () => {
    if (items.length === 0) return '#';
    const lines = items.map(i =>
      `• ${i.name} (x${i.qty}) — ₹${(i.price * i.qty).toLocaleString('en-IN')}`
    ).join('\n');
    const total = `\n\n*Total: ₹${totalPrice.toLocaleString('en-IN')}*`;
    return `https://wa.me/917880087088?text=${encodeURIComponent(
      `Hi! I'd like to order the following from BASANTI:\n\n${lines}${total}\n\nPlease confirm availability.`
    )}`;
  };

  const handleShopifyCheckout = async () => {
    if (checkingOut) return;
    const cartItems = items.filter(i => i.variantId);
    if (cartItems.length === 0) {
      window.open(waCheckoutUrl(), '_blank');
      setTimeout(() => { clearCart(); setIsOpen(false); }, 500);
      return;
    }
    setCheckingOut(true);
    try {
      const url = await createCartFromItems(cartItems);
      if (url) {
        clearCart();
        setIsOpen(false);
        window.location.href = url;
      } else {
        window.open(waCheckoutUrl(), '_blank');
        setTimeout(() => { clearCart(); setIsOpen(false); }, 500);
      }
    } catch {
      window.open(waCheckoutUrl(), '_blank');
      setTimeout(() => { clearCart(); setIsOpen(false); }, 500);
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="cart-backdrop" onClick={() => setIsOpen(false)} />
      )}

      {/* Drawer */}
      <div className={`cart-drawer${isOpen ? ' cart-drawer--open' : ''}`}>
        {/* Header */}
        <div className="cart-drawer__header">
          <div className="cart-drawer__title">
            <span className="cart-drawer__title-icon">◈</span>
            Your Cart
            {totalItems > 0 && (
              <span className="cart-drawer__count">{totalItems}</span>
            )}
          </div>
          <button className="cart-drawer__close" onClick={() => setIsOpen(false)} aria-label="Close cart">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">◈</div>
              <p>Your cart is empty</p>
              <span>Add some luxury to your table</span>
            </div>
          ) : (
            <div className="cart-drawer__items">
              {items.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item__img">
                    <img src={item.images[0]} alt={item.name} />
                  </div>
                  <div className="cart-item__info">
                    <div className="cart-item__name">{item.name}</div>
                    <div className="cart-item__meta">{item.pieces} pcs · {item.category}</div>
                    <div className="cart-item__price">₹{item.price.toLocaleString('en-IN')}</div>
                    <div className="cart-item__controls">
                      <div className="cart-item__qty">
                        <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                      </div>
                      <button className="cart-item__remove" onClick={() => removeFromCart(item.id)} title="Remove">
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="cart-item__subtotal">
                    ₹{(item.price * item.qty).toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__summary">
              <div className="cart-drawer__summary-row">
                <span>Subtotal ({totalItems} item{totalItems > 1 ? 's' : ''})</span>
                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="cart-drawer__summary-row cart-drawer__summary-row--shipping">
                <span>Shipping</span>
                <span className="cart-drawer__free">Free</span>
              </div>
              <div className="cart-drawer__divider" />
              <div className="cart-drawer__summary-row cart-drawer__summary-row--total">
                <span>Total</span>
                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {SHOPIFY_ENABLED ? (
              <button
                className="cart-drawer__checkout-btn"
                onClick={handleShopifyCheckout}
                disabled={checkingOut}
                style={{ border: 'none', cursor: checkingOut ? 'wait' : 'pointer', background: 'linear-gradient(135deg, #c8824a, #e8b87a)' }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {checkingOut ? 'Processing…' : 'Proceed to Checkout'}
              </button>
            ) : (
              <a
                href={waCheckoutUrl()}
                target="_blank"
                rel="noopener"
                className="cart-drawer__checkout-btn"
                onClick={() => { setTimeout(() => { clearCart(); setIsOpen(false); }, 500); }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Order via WhatsApp
              </a>
            )}

            <button className="cart-drawer__clear" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
