import { api, say, useData, isActive } from '@/api';
import OrderCard from '@/components/OrderCard';

export default function Orders() {
  const [orders, load] = useData('/admin/orders');
  const run = req => req.then(load).catch(say);
  return (<><h1>All orders</h1>
    {orders?.map(o => <OrderCard key={o._id} o={o}>
      {isActive(o) && <form className="status" onSubmit={e => { e.preventDefault(); run(api.patch(`/admin/orders/${o._id}`, { status: e.target.status.value })); }}>
        <select name="status" required defaultValue=""><option value="" disabled>Update order status</option><option value="in transit">In-transit</option><option value="delivered">Delivered</option></select>
        <button>Update</button>
        <button type="button" onClick={() => run(api.patch(`/orders/${o._id}/cancel`))}>Cancel</button>
      </form>}
    </OrderCard>)}
  </>);
}
