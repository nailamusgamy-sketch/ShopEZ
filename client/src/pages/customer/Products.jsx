import { Link } from 'react-router-dom';
import { useData } from '@/api';
import ProductFilters, { useProductFilters } from '@/components/ProductFilters';
import ProductGrid from '@/components/ProductCard';

function Recommended({ categories }) {
  const [list] = useData('/recommendations');
  const shown = list?.filter(p => !categories.length || categories.includes(p.category)).slice(0, 4);
  if (!shown?.length) return null;
  return (<>
    <h2>Recommended for You</h2>
    <ProductGrid products={shown} />
  </>);
}

export default function Products() {
  const [list] = useData('/products');
  const filters = useProductFilters(list);
  if (!list) return <p>Loading…</p>;

  return (
    <div className="catalog">
      <ProductFilters list={list} filters={filters} />
      <div>
        {localStorage.getItem('token') && <Recommended categories={filters.categories} />}
        <h2>All Products</h2>
        {!filters.shown.length && <p>No products match. Clear a filter to see more.</p>}
        <ProductGrid products={filters.shown} actions={p => <Link className="chip" to={`/checkout?productId=${p._id}&quantity=1`}>Shop now</Link>} />
      </div>
    </div>
  );
}
