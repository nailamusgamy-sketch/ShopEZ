import { Cart, Order } from '../models/Schema.js';
import { fail, snapshot } from '../utils/helpers.js';
import { sendOrderMail } from '../utils/mail.js';

export const myOrders = async (req, res) => res.json(await Order.find({ userId: req.user.id }).sort('-orderDate'));


export async function checkout(req, res) {
  const { productId, size, quantity, name, mobile, address, pincode, paymentMethod, note } = req.body;
  const source = productId ? [{ productId, size, quantity: Number(quantity) }] : await Cart.find({ userId: req.user.id });
  if (!source.length) throw fail('Your cart is empty');
  const deliveryDate = new Date(Date.now() + 5 * 864e5);
  const docs = [];
  for (const s of source)
    docs.push({ ...(await snapshot(s.productId, s.size, s.quantity)), userId: req.user.id,
      name, email: req.user.email, mobile, address, pincode, paymentMethod, deliveryDate, note });
  for (const d of docs) await new Order(d).validate();
  const made = await Order.insertMany(docs);
  if (!productId) await Cart.deleteMany({ _id: { $in: source.map(s => s._id) } });
  sendOrderMail(req.user.email, docs);
  res.status(201).json({ message: 'Order placed', ids: made.map(o => o._id) });
}

export async function cancelOrder(req, res) {
  const filter = { _id: req.params.id, orderStatus: { $in: ['order placed', 'in transit'] } };
  if (req.user.usertype !== 'admin') filter.userId = req.user.id;
  const order = await Order.findOneAndUpdate(filter, { orderStatus: 'cancelled' }, { returnDocument: 'after' });
  if (!order) throw fail('This order cannot be cancelled');
  res.json(order);
}

export const orders = async (req, res) => res.json(await Order.find().sort('-orderDate'));

export async function setStatus(req, res) {
  const { status } = req.body;
  if (!['in transit', 'delivered'].includes(status)) return res.status(400).json({ message: 'Invalid status' });
  const order = await Order.findOneAndUpdate({ _id: req.params.id, orderStatus: { $nin: ['cancelled', 'delivered'] } },
    { orderStatus: status, ...(status === 'delivered' && { deliveryDate: new Date() }) }, { returnDocument: 'after' });
  if (!order) return res.status(400).json({ message: 'Order can no longer be changed' });
  res.json(order);
}
