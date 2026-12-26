import { Link } from 'react-router-dom';
import { api, say, useData } from '@/api';
import ProductFilters, { useProductFilters } from '@/components/ProductFilters';
import ProductGrid from '@/components/ProductCard';

export default function AdminProducts() {
  const [list, load] = useData('/products');
  const filters = useProductFilters(list);
  if (!list) return <p>Loading…</p>;
  const remove = p => confirm(`Delete ${p.title}?`) && api.delete(`/admin/products/${p._id}`).then(load).catch(say);

  return (
    <div className="catalog">
      <ProductFilters list={list} filters={filters} />
      <div>
        <h2>All Products</h2>
        {!filters.shown.length && <p>No products match. Clear a filter to see more.</p>}
        <ProductGrid products={filters.shown} actions={p => (<>
          <Link to={`/admin/products/${p._id}/edit`}>Update</Link>
          <button onClick={() => remove(p)}>Delete</button>
        </>)} />
      </div>
    </div>
  );
}
