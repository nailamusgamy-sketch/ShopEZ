import { Link } from 'react-router-dom';
import { api, say, useData, rupiah } from '@/api';

export default function Dashboard() {
  const [s] = useData('/admin/stats');
  if (!s) return <p>Loading…</p>;
  const banner = e => {
    e.preventDefault();
    api.put('/admin/banner', Object.fromEntries(new FormData(e.target))).then(() => alert('Banner updated')).catch(say);
  };
  return (<>
    <h1>Admin dashboard</h1>
    <div className="grid">
      {[['Total users', s.users, '/admin/users', 'View all'], ['All Products', s.products, '/admin/products', 'View all'],
        ['All Orders', `${s.orders} (${s.pending} new)`, '/admin/orders', 'View all'], ['Add Product', '(new)', '/admin/products/new', 'Add now']].map(([t, n, to, label]) =>
        <article key={t}><h3>{t}</h3><p>{n}</p><Link className="chip" to={to}>{label}</Link></article>)}
    </div>
    <form onSubmit={banner}><h2>Update banner</h2><input name="banner" type="url" placeholder="Image URL" required /><button>Update banner</button></form>
  </>);
}
