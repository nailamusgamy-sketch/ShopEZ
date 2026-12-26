import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api, say, useData } from '@/api';

export default function Checkout() {
  const { search } = useLocation();
  const go = useNavigate();
  const [busy, setBusy] = useState(false);
  const productId = new URLSearchParams(search).get('productId');
  const needSize = productId && !new URLSearchParams(search).get('size');
  const [list] = useData('/products');
  const sizes = (needSize && list?.find(p => p._id === productId)?.sizes) || [];
  const submit = e => {
    e.preventDefault();
    setBusy(true);
    const body = { ...Object.fromEntries(new URLSearchParams(search)), ...Object.fromEntries(new FormData(e.target)) };
    api.post('/orders', body).then(r => go(`/order-details?ids=${r.data.ids}`))
      .catch(x => { say(x); setBusy(false); });
  };
  return (<form onSubmit={submit}>
    <h1>Order details</h1>
    {sizes.length > 0 && <select name="size" required defaultValue="">
      <option value="" disabled>Choose size</option>{sizes.map(s => <option key={s}>{s}</option>)}
    </select>}
    <input name="name" placeholder="Recipient name" required />
    <input name="mobile" type="tel" placeholder="Mobile number" required />
    <textarea name="address" placeholder="Shipping address" required />
    <input name="pincode" placeholder="Postal code" required />
    <textarea name="note" placeholder="Product requests (optional)" maxLength="300" />
    <select name="paymentMethod"><option>COD</option><option>Bank transfer</option><option>E-wallet</option><option>Netbanking</option></select>
    <p>Payment is simulated. No money is charged.</p>
    <button disabled={busy}>Place order</button>
  </form>);
}
