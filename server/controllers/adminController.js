import { Order, Product, User } from '../models/Schema.js';

export async function stats(req, res) {
  const orders = await Order.find();
  const sold = {};
  for (const o of orders.filter(o => o.orderStatus !== 'cancelled')) sold[o.title] = (sold[o.title] || 0) + o.quantity;
  res.json({
    best: Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 5),
    recent: [...orders].sort((a, b) => b.orderDate - a.orderDate).slice(0, 5),
    users: await User.countDocuments(), products: await Product.countDocuments(), orders: orders.length, pending: orders.filter(o => o.orderStatus === 'order placed').length,
    sales: orders.filter(o => o.orderStatus !== 'cancelled')
      .reduce((sum, o) => sum + Math.round(o.price * (1 - o.discount / 100)) * o.quantity, 0)
  });
}
