import { Admin, Cart, Order, Product, Review } from '../models/Schema.js';
import { fail } from '../utils/helpers.js';

async function addCategory(name) {
  await Admin.updateOne({}, { $addToSet: { categories: name } }, { upsert: true });
}

export async function products(req, res) {
  const sold = await Order.aggregate([{ $match: { orderStatus: { $ne: 'cancelled' } } },
    { $group: { _id: '$productId', total: { $sum: '$quantity' } } }]);
  const count = Object.fromEntries(sold.map(s => [s._id, s.total]));
  const list = await Product.find().sort('-_id').lean();
  res.json(list.map(p => ({ ...p, sold: count[String(p._id)] || 0 })));
}

export const product = async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) throw fail('Product not found', 404);
  res.json(p);
};

export async function related(req, res) {
  const p = await Product.findById(req.params.id);
  res.json(p ? await Product.find({ category: p.category, _id: { $ne: p._id } }).limit(4) : []);
}

export const reviews = async (req, res) => res.json(await Review.find({ productId: req.params.id }).sort('-createdAt'));

export async function addReview(req, res) {
  const productId = req.params.id, userId = req.user.id;
  if (!(await Order.exists({ productId, userId, orderStatus: 'delivered' })))
    throw fail('You can review this product after the order is delivered', 403);
  const { rating, comment } = req.body;
  const data = { productId, userId, username: req.user.username, rating: Number(rating), comment };
  await new Review(data).validate();
  await Review.updateOne({ productId, userId }, data, { upsert: true });
  res.status(201).json({ message: 'Review saved' });
}

// Rekomendasi personal: skor dari riwayat pesanan (bobot 3) dan keranjang (bobot 2).
// Rekomendasi: skor per kategori (keranjang = 2, pesanan = 3)
export async function recommendations(req, res) {
  const [orders, inCart, all] = await Promise.all([
    Order.find({ userId: req.user.id, orderStatus: { $ne: 'cancelled' } }),
    Cart.find({ userId: req.user.id }),
    Product.find().lean()
  ]);
  const byId = new Map(all.map(p => [String(p._id), p]));
  const score = {}, owned = new Set();
  const key = p => p.category.trim().toLowerCase();

  for (const [items, weight] of [[orders, 3], [inCart, 2]]) {
    for (const item of items) {
      const p = byId.get(item.productId);
      if (!p) continue;
      owned.add(item.productId);
      score[key(p)] = (score[key(p)] || 0) + weight;
    }
  }

  // Produk yang belum dimiliki tampil lebih dulu. Kalau semua sudah pernah dibeli, tetap ditampilkan.
  const isNew = p => (owned.has(String(p._id)) ? 0 : 1);
  res.json(all.filter(p => score[key(p)])
    .sort((a, b) => isNew(b) - isNew(a) || score[key(b)] - score[key(a)]));
}

export async function createProduct(req, res) {
  const p = await Product.create(req.body);
  await addCategory(p.category);
  res.status(201).json(p);
}

export async function updateProduct(req, res) {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
  if (!p) return res.status(404).json({ message: 'Product not found' });
  await addCategory(p.category);
  res.json(p);
}

export async function deleteProduct(req, res) {
  const p = await Product.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: 'Product not found' });
  await Cart.deleteMany({ productId: p.id });
  await Review.deleteMany({ productId: p.id });
  res.json({ message: 'Product deleted' });
}