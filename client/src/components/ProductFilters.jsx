import { useSearchParams } from 'react-router-dom';
import { finalPrice as final } from '@/api';

export function useProductFilters(list) {
  const [params, setParams] = useSearchParams();
  const [q, sort, max] = ['q', 'sort', 'max'].map(k => params.get(k) || '');
  const [categories, genders] = ['category', 'gender'].map(k => params.getAll(k));
  const toggle = (k, v) => {
    const n = new URLSearchParams(params), values = n.getAll(k);
    n.delete(k);
    (values.includes(v) ? values.filter(x => x !== v) : [...values, v]).forEach(x => n.append(k, x));
    setParams(n, { replace: true });
  };
  const set = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n, { replace: true }); };
  // Setiap kata yang dicari harus cocok dengan awal kata pada data produk
  const match = p => {
    const words = [p.title, p.category, p.description, p.gender].join(' ').toLowerCase().split(/[^a-z0-9]+/);
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(k => words.some(w => w.startsWith(k)));
  };
  const shown = (list || []).filter(p => match(p)
    && (!categories.length || categories.includes(p.category)) && (!genders.length || genders.includes(p.gender))
    && (!max || final(p) <= Number(max)))
    .sort((a, b) => sort === 'low' ? final(a) - final(b) : sort === 'high' ? final(b) - final(a) : sort === 'discount' ? b.discount - a.discount : b.sold - a.sold);
  return { q, sort, max, categories, genders, toggle, set, shown };
}

export default function ProductFilters({ list, filters }) {
  const { q, sort, max, categories, genders, toggle, set } = filters;
  return (
    <aside><h3>Filters</h3>
      {q && <button onClick={() => set('q', '')}>Clear search: {q}</button>}
      <fieldset><legend>Sort By</legend>
        {[['', 'Popular'], ['low', 'Price (low to high)'], ['high', 'Price (high to low)'], ['discount', 'Discount']].map(([v, t]) =>
          <label key={v}><input type="radio" name="sort" checked={sort === v} onChange={() => set('sort', v)} /> {t}</label>)}
      </fieldset>
      {[['category', categories, [...new Set(list.map(p => p.category))]], ['gender', genders, ['Men', 'Women', 'Unisex']]].map(([key, chosen, options]) => (
        <fieldset key={key}><legend>{key === 'category' ? 'Categories' : 'Gender'}</legend>
          {options.map(o => <label key={o}><input type="checkbox" checked={chosen.includes(o)} onChange={() => toggle(key, o)} /> {o}</label>)}
        </fieldset>))}
      <input type="number" min="0" placeholder="Max price (₹)" value={max} onChange={e => set('max', e.target.value)} />
    </aside>
  );
}
