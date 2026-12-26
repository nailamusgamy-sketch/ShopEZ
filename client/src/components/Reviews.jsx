import { api, say, useData } from '@/api';

function ReviewForm({ id, onSubmit }) {
  const [orders] = useData('/orders');
  const mine = orders?.filter(o => o.productId === id && o.orderStatus !== 'cancelled') || [];
  if (!mine.length) return null;
  // Ulasan baru bisa ditulis setelah pesanan diterima
  if (!mine.some(o => o.orderStatus === 'delivered')) return <p>You can write a review after your order is delivered.</p>;
  return (<form onSubmit={onSubmit}>
    <select name="rating" aria-label="Rating">{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} stars</option>)}</select>
    <textarea name="comment" placeholder="Your review" maxLength="500" required />
    <button>Send review</button>
  </form>);
}

export default function Reviews({ id, user }) {
  const [list, load] = useData(`/products/${id}/reviews`);
  const submit = e => {
    e.preventDefault();
    api.post(`/products/${id}/reviews`, Object.fromEntries(new FormData(e.target))).then(load).catch(say);
  };
  return (<>
    <h2>Customer reviews</h2>
    {list && !list.length && <p>No reviews yet.</p>}
    {list?.map(r => <article className="review" key={r._id}><b>{'★'.repeat(r.rating)}</b> {r.username}<p>{r.comment}</p></article>)}
    {user?.usertype === 'customer' && <ReviewForm id={id} onSubmit={submit} />}
  </>);
}