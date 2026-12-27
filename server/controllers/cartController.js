import { Cart, Product } from '../models/Schema.js';
import { snapshot } from '../utils/helpers.js';

export const cart = async (req, res) => {
  const lines = await Cart.find({ userId: req.user.id }).lean();
  const list = await Product.find({ _id: { $in: lines.map(l => l.productId) } }).lean();
  const byId = new Map(list.map(p => [String(p._id), p]));
  res.json(lines.map(l => {
    const p = byId.get(l.productId);
    return p ? { ...l, price: p.price, discount: p.discount } : l;
  }));
};

export async function addToCart(req, res) {
  const data = await snapshot(req.body.productId, req.body.size, Number(req.body.quantity));
  const found = await Cart.findOne({ userId: req.user.id, productId: data.productId, size: data.size });
  if (found) data.quantity += found.quantity;
  const saved = found
    ? await Cart.findByIdAndUpdate(found.id, data, { returnDocument: 'after' })
    : await Cart.create({ ...data, userId: req.user.id });
  res.status(201).json(saved);
}

export async function removeFromCart(req, res) {
  await Cart.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.json({ message: 'Removed' });
}
