import { Link } from 'react-router-dom';
import { useData } from '@/api';
import Products from './Products';
const CATEGORY_IMAGES = {
  Fashion: 'https://i.pinimg.com/736x/ce/a7/f9/cea7f96a7b6c1c56b8ab12955a1b671b.jpg',
  Electronics: 'https://i.pinimg.com/1200x/b8/41/bf/b841bf643a9ce302bcd5399625b2ee44.jpg',
  Mobiles: 'https://i.pinimg.com/736x/42/71/22/4271227e5e6439b250a68a17c8cf01a9.jpg',
  Groceries: 'https://i.pinimg.com/736x/58/81/7f/58817f208a8d191130acb7438636534d.jpg',
  Sports: 'https://i.pinimg.com/736x/0c/bd/56/0cbd562cc77b5581561f3eb3e1cf31f1.jpg',
  Laptops: 'https://i.pinimg.com/736x/ad/ca/90/adca903c597abe4a881fb63e37c5c34b.jpg',
};

function CategoryList({ categories }) {
  return (<>
    <h2>Shop by category</h2>
    <div className="category-list">
      {categories.map(c => (
        <Link className="tile" key={c} to={`/products?category=${encodeURIComponent(c)}`}>
          <img src={CATEGORY_IMAGES[c] || `/categories/${c.toLowerCase()}.jpg`} alt=""
            onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/300x200/eeedff/1e1b4b?text=${encodeURIComponent(c)}`; }} />{c}
        </Link>
      ))}
    </div>
  </>);
}

export default function Home() {
  const [home] = useData('/home');
  if (!home) return <p>Loading…</p>;
  return (<>
    {home.banner && <img className="banner" src={home.banner} alt="Current promotion" />}
    <CategoryList categories={home.categories} />
    <section><Products /></section>
  </>);
}
