import { useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { api } from '@/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Login from '@/pages/Login';
import Home from '@/pages/customer/Home';
import Products from '@/pages/customer/Products';
import ProductDetail from '@/pages/customer/ProductDetail';
import Cart from '@/pages/customer/Cart';
import OrderDetails from '@/pages/customer/OrderDetails';
import Checkout from '@/pages/customer/Checkout';
import Profile from '@/pages/customer/Profile';
import Dashboard from '@/pages/admin/Dashboard';
import Users from '@/pages/admin/Users';
import Orders from '@/pages/admin/Orders';
import AdminProducts from '@/pages/admin/Products';
import ProductForm from '@/pages/admin/ProductForm';

function useAuth() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  const go = useNavigate();

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    go(user.usertype === 'admin' ? '/admin' : '/');
  };

  const logout = async () => {
    await api.post('/logout').catch(() => {});
    localStorage.clear();
    setUser(null);
    go('/');
  };

  return { user, isAdmin: user?.usertype === 'admin', login, logout };
}

export default function App() {
  const { user, isAdmin, login, logout } = useAuth();
  const { pathname } = useLocation();
  const need = page => user ? page : <Navigate to="/login" />;
  const navbar = <Navbar user={user} isAdmin={isAdmin} logout={logout} />;

  const customerLayout = <>{navbar}<main><Outlet /></main><Footer /></>;
  const adminLayout = <>{navbar}<main className="admin"><Outlet /></main></>;

  return (
    <Routes>
      <Route element={!isAdmin ? customerLayout : pathname.startsWith('/products/') ? adminLayout : <Navigate to="/admin" replace />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail user={user} />} />
        <Route path="/login" element={<Login login={login} />} />
        <Route path="/cart" element={need(<Cart />)} />
        <Route path="/order-details" element={need(<OrderDetails />)} />
        <Route path="/checkout" element={need(<Checkout />)} />
        <Route path="/profile" element={need(<Profile user={user} logout={logout} />)} />
      </Route>

      <Route path="/admin" element={isAdmin ? adminLayout : <Navigate to="/login" replace />}>
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="orders" element={<Orders />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/new" element={<ProductForm key="new" />} />
        <Route path="products/:id/edit" element={<ProductForm key="edit" />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
