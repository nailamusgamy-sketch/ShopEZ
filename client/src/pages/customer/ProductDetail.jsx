import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, say, useData } from '@/api';
import ProductGrid, { Price } from '@/components/ProductCard';
import ImageSlider from '@/components/ImageSlider';
import Reviews from '@/components/Reviews';

function RelatedProducts({ id }) {
  const [related] = useData(`/products/${id}/related`);
  if (!related?.length) return null;
  return (<>
    <h2>Similar products</h2>
    <ProductGrid products={related} />
  </>);
}

function DetailView({ user }) {
  const { id } = useParams();
  const [p] = useData(`/products/${id}`);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const go = useNavigate();
  if (!p) return <p>Loading…</p>;
  const ready = () => {
    if (!user) return go('/login');
    if (p.sizes.length && !size) return alert('Choose a size first');
    return true;
  };
  const add = () => {
    if (!ready()) return;

    api.post('/cart', { productId: id, size, quantity })
      .then(() => {
        alert('Successfully added to cart!');
        go('/cart');
      })
      .catch(say);
  };
  const buy = () => ready() && go(`/checkout?${new URLSearchParams({ productId: id, size, quantity })}`);
  return (<><div className="detail">
    <ImageSlider images={[p.mainImg, ...p.carousel].filter(Boolean)} title={p.title} />
    <div><h1>{p.title}</h1><p>{p.description}</p><Price p={p} />
      {p.sizes.length > 0 && <select value={size} onChange={e => setSize(e.target.value)}>
        <option value="">Choose size</option>{p.sizes.map(s => <option key={s}>{s}</option>)}</select>}
      <input type="number" min="1" value={quantity} onChange={e => setQuantity(Number(e.target.value))} />
      {user?.usertype !== 'admin' &&
      <div className="row"><button onClick={buy}>Shop now</button>
        <button className="cart-button" onClick={add}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 4h2l3 11h10l3-8H6M9 20h.01M18 20h.01M13.5 8.5v4M11.5 10.5h4" />
          </svg>
          Add to cart
        </button>
      </div>}
    </div>
  </div><Reviews id={id} user={user} /><RelatedProducts id={id} /></>);
}

export default function ProductDetail({ user }) {
  const { id } = useParams();
  return <DetailView key={id} user={user} />;
}