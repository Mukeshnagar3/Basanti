import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import './cart.css'
import App from './App.jsx'
import { AppProvider } from './context/AppContext.jsx'
import { CartProvider } from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AppProvider>
  </StrictMode>,
)
