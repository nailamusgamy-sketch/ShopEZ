import { api, say, useData, isActive } from '@/api';
import OrderCard from '@/components/OrderCard';

export default function Profile({ user, logout }) {
  const [orders, load] = useData('/orders');
  if (!orders) return <p>Loading…</p>;
  return (<>
    <div className="profile">
    <aside className="price-box">
      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Orders:</b> {orders.length}</p>
      <button onClick={logout}>Logout</button>
    </aside>
    <div>
    <h2>Orders</h2>
    {orders.map(o => <OrderCard key={o._id} o={o}>
      {isActive(o) && <button onClick={() => api.patch(`/orders/${o._id}/cancel`).then(load).catch(say)}>Cancel order</button>}
    </OrderCard>)}
    </div>
    </div>
  </>);
}
