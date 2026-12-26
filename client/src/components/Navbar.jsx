import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '@/api';

const Icon = ({ d }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>
);

function SearchBar() {
  const go = useNavigate();
  const search = e => {
    e.preventDefault();
    go(`/products?q=${encodeURIComponent(e.target.q.value)}`);
  };
  return (
    <form className="search" onSubmit={search}>
      <input name="q" placeholder="Search Electronics, Fashion, mobiles, etc." aria-label="Search products" />
      <button aria-label="Search"><Icon d="M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM16 16l5 5" /></button>
    </form>
  );
}

function CustomerNavbar({ user, logout }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!user) return setCount(0);
    const load = () => api.get('/cart').then(r => setCount(r.data.length)).catch(() => {});
    load();
    window.addEventListener('cart-changed', load);
    return () => window.removeEventListener('cart-changed', load);
  }, [user]);

  return (
    <header>
      <Link to="/" className="brand">ShopEZ</Link>
      <SearchBar />
      <nav>
        <Link to="/products">Products</Link>
        {user ? (<>
          <Link to="/cart" aria-label="Cart"><Icon d="M3 4h2l3 11h10l3-8H6M9 20h.01M18 20h.01" /> {count}</Link>
          <Link to="/profile">{user.username}</Link>
          <button onClick={logout}>Log out</button>
        </>) : <Link to="/login">Log in</Link>}
      </nav>
    </header>
  );
}

function AdminNavbar({ logout }) {
  // Cek pesanan baru setiap 15 detik dan setelah ada perubahan
  const [pending, setPending] = useState(0);
  useEffect(() => {
    const load = () => api.get('/admin/stats').then(r => setPending(r.data.pending)).catch(() => {});
    load();
    const timer = setInterval(load, 15000);
    window.addEventListener('cart-changed', load);
    return () => {
      clearInterval(timer);
      window.removeEventListener('cart-changed', load);
    };
  }, []);

  return (
    <header className="admin">
      <Link to="/admin" className="brand">ShopEZ (admin)</Link>
      <nav>
        <Link to="/admin">Home</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/orders">Orders{pending > 0 && ` (${pending} new)`}</Link>
        <Link to="/admin/products">Products</Link>
        <Link to="/admin/products/new">New product</Link>
        <button onClick={logout}>Log out</button>
      </nav>
    </header>
  );
}

export default function Navbar({ user, isAdmin, logout }) {
  return isAdmin ? <AdminNavbar logout={logout} /> : <CustomerNavbar user={user} logout={logout} />;
}
