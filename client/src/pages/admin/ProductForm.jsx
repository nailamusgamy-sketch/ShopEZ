import { useNavigate, useParams } from 'react-router-dom';
import { api, say, useData } from '@/api';

// Pilih sesuai jenis barang. Barang tanpa ukuran (misalnya HP) tidak perlu dicentang.
const SIZES = {
  'Ukuran pakaian': ['S', 'M', 'L', 'XL'],
  'Ukuran sepatu': ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
};

function Fields({ p = {} }) {
  const go = useNavigate();
  const submit = e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.sizes = new FormData(e.target).getAll('sizes');
    data.carousel = [data.img1, data.img2, data.img3].filter(Boolean);
    (p._id ? api.put(`/admin/products/${p._id}`, data) : api.post('/admin/products', data))
      .then(() => go('/admin/products')).catch(say);
  };
  const field = (name, label, props) => <label>{label}<input name={name} defaultValue={Array.isArray(p[name]) ? p[name].join(', ') : p[name]} {...props} /></label>;
  return (<form onSubmit={submit}>
    <h1>{p._id ? 'Edit product' : 'New product'}</h1>
    {field('title', 'Name', { required: true })}
    {field('description', 'Description', { required: true })}
    {field('mainImg', 'Thumbnail URL', { required: true, type: 'url' })}
    {[1, 2, 3].map(i => <input key={i} name={`img${i}`} type="url" placeholder={`Add on img${i} url`} defaultValue={p.carousel?.[i - 1]} />)}
    {field('category', 'Category', { required: true })}
    {Object.entries(SIZES).map(([label, list]) => (
      <fieldset key={label}><legend>{label}</legend>
        {list.map(v => <label key={v}><input type="checkbox" name="sizes" value={v} defaultChecked={p.sizes?.includes(v)} /> {v}</label>)}
      </fieldset>
    ))}
    <label>Gender<select name="gender" defaultValue={p.gender || 'Unisex'}><option>Men</option><option>Women</option><option>Unisex</option></select></label>
    {field('price', 'Price (₹)', { type: 'number', min: 0, required: true })}
    {field('discount', 'Discount (%)', { type: 'number', min: 0, max: 100, required: true })}
    <button>Save product</button>
  </form>);
}

function Edit({ id }) {
  const [p] = useData(`/products/${id}`);
  return p ? <Fields p={p} /> : <p>Loading…</p>;
}

export default function ProductForm() {
  const { id } = useParams();
  return id ? <Edit id={id} /> : <Fields />;
}
