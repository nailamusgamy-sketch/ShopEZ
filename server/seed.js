import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Admin, Product, User } from './models/Schema.js';

const img = t => `https://placehold.co/600x600?text=${encodeURIComponent(t)}`;
await mongoose.connect(process.env.MONGO_URI);
await User.updateOne({ email: 'admin@shopez.com' },
  { username: 'Admin', password: await bcrypt.hash('admin123', 10), usertype: 'admin' }, { upsert: true });
await Admin.updateOne({}, { banner: 'https://placehold.co/1200x300?text=Super+Sale',
  $addToSet: { categories: { $each: ['Fashion', 'Mobiles', 'Electronics', 'Sports', 'Groceries'] } } }, { upsert: true });
if (!(await Product.countDocuments())) {
  const list = [['Gold bangle', 'Fashion', 'Women', 2500, 10], ['Running shoes', 'Fashion', 'Men', 4500, 20],
    ['Smartphone', 'Mobiles', 'Unisex', 35000, 15], ['Wireless earbuds', 'Electronics', 'Unisex', 2999, 35],
    ['Cricket bat', 'Sports', 'Unisex', 1699, 23], ['Rice 5 kg', 'Groceries', 'Unisex', 800, 5]];
  await Product.insertMany(list.map(([title, category, gender, price, discount]) => ({
    title, category, gender, price, discount, mainImg: img(title), description: `${title} for everyday use.`,
    sizes: title === 'Running shoes' ? ['40', '41', '42'] : [] })));
}
console.log('Data contoh siap. Admin: admin@shopez.com / admin123');
await mongoose.disconnect();
