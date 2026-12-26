import { Product } from '../models/Schema.js';

export const fail = (message, status = 400) => Object.assign(new Error(message), { status });

export async function snapshot(productId, size, quantity) {
  const p = await Product.findById(productId);
  if (!p) throw fail('Product not found', 404);
  if (p.sizes.length && !p.sizes.includes(size)) throw fail('Choose an available size');
  if (!Number.isInteger(quantity) || quantity < 1) throw fail('Invalid quantity');
  const { title, description, mainImg, price, discount } = p;
  return { productId: p.id, title, description, mainImg, price, discount, size: p.sizes.length ? size : '', quantity };
}
