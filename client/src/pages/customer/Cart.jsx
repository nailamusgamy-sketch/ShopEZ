import { Link } from 'react-router-dom';
import { api, say, useData, rupiah, finalPrice as final } from '@/api';
import { Price } from '@/components/ProductCard';

export default function Cart() {
  const [items, load] = useData('/cart');
  if (!items) return <p>Loading…</p>;
  if (!items.length) return <p>Your cart is empty. <Link to="/products">Browse products</Link></p>;
  const mrp = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const total = items.reduce((s, i) => s + final(i) * i.quantity, 0);
  return (<>
    <h1>Cart</h1>
    <div className="cart-layout">
    <div>
    {items.map(i => <article className="line" key={i._id}>
      <img src={i.mainImg} alt="" />
      <div><h3>{i.title}</h3><p>{i.size && `Size ${i.size}, `}quantity {i.quantity}</p><Price p={i} />
        <button onClick={() => api.delete(`/cart/${i._id}`).then(load).catch(say)}>Remove</button></div>
    </article>)}
    </div>
    <aside className="price-box">
    <h2>Price Details</h2><p>Total MRP: {rupiah(mrp)}<br />Discount on MRP: {rupiah(mrp - total)}<br />Delivery Charges: {rupiah(0)}<br /><b>Final Price: {rupiah(total)}</b></p>
    <Link className="chip" to="/checkout">Place order</Link>
    </aside>
    </div>
  </>);
}
