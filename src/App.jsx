import { useState } from 'react';
import { Snackbar } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import useLocalStorage from './hooks/useLocalStorage';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';
import { addToCart, getCartCount } from './utils/cartUtils';

const CART_STORAGE_KEY = 'kr5-react-shop-cart';

function App() {
  // Корзина нужна на нескольких страницах, поэтому хранится здесь.
  const [cart, setCart] = useLocalStorage(CART_STORAGE_KEY, []);
  const [notice, setNotice] = useState('');

  function handleAddToCart(product) {
    setCart((prevCart) => addToCart(prevCart, product));
    setNotice(`Добавлено в корзину: ${product.title}`);
  }

  return (
    <div className="app">
      <Header cartCount={getCartCount(cart)} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/catalog"
          element={<CatalogPage onAddToCart={handleAddToCart} />}
        />
        <Route
          path="/catalog/:productId"
          element={<ProductPage onAddToCart={handleAddToCart} />}
        />
        <Route
          path="/order"
          element={<OrderPage cart={cart} onOrderSent={() => setCart([])} />}
        />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Snackbar
        open={notice !== ''}
        message={notice}
        autoHideDuration={2500}
        onClose={() => setNotice('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </div>
  );
}

export default App;
