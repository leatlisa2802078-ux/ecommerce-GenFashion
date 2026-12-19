import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Men from './pages/Men';
import Women from './pages/Women';
import Kids from './pages/Kisds';
import Shoes from './pages/Shoes';
import Bags from './pages/Bage';
import Accessories from './pages/Accessories';
import Sportswear from './pages/Sportswear';
import Sale from './pages/Sale';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import OrderTracking from './pages/OrderTracking';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="men" element={<Men />} />
        <Route path="women" element={<Women />} />
        <Route path="kids" element={<Kids />} />
        <Route path="shoes" element={<Shoes />} />
        <Route path="bags" element={<Bags />} />
        <Route path="accessories" element={<Accessories />} />
        <Route path="sportswear" element={<Sportswear />} />
        <Route path="sale" element={<Sale />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="account" element={<Account />} />
        <Route path="track-order" element={<OrderTracking />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}