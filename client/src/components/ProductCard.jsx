import { Link } from 'react-router-dom';
import { rupiah, finalPrice as final } from '@/api';

export const Price = ({ p }) => <p><b>{rupiah(final(p))}</b> {p.discount > 0 && <><s>{rupiah(p.price)}</s> {p.discount}% off</>}</p>;

function ProductCard({ product: p, children }) {
  return (
    <article>
      <Link to={`/products/${p._id}`}><img src={p.mainImg} alt={p.title} /><h3>{p.title}</h3></Link>
      <small>{p.description}</small>
      <Price p={p} />
      {children}
    </article>
  );
}

export default function ProductGrid({ products, actions }) {
  return (
    <div className="grid">
      {products.map(p => <ProductCard key={p._id} product={p}>{actions?.(p)}</ProductCard>)}
    </div>
  );
}
