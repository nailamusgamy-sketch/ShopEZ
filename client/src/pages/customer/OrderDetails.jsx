import { Link, useSearchParams } from 'react-router-dom';
import { useData } from '@/api';
import OrderCard from '@/components/OrderCard';

export default function OrderDetails() {
  const [params] = useSearchParams();
  const [orders] = useData('/orders');
  if (!orders) return <p>Loading…</p>;
  const ids = (params.get('ids') || '').split(',');
  return (<>
    <h1>Order confirmed</h1>
    <p>Thank you! Your order has been placed.</p>
    {orders.filter(o => ids.includes(o._id)).map(o => <OrderCard key={o._id} o={o} />)}
    <Link className="chip" to="/profile">View all orders</Link>
  </>);
}
