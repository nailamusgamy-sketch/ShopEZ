import mongoose from 'mongoose';

const { Schema, model } = mongoose;
const text = { 
  type: String, 
  required: true, 
  trim: true 
};

const item = { 
  title: String, 
  description: String, 
  mainImg: String, 
  size: String,
  quantity: { 
    type: Number, 
    min: 1, 
    default: 1 
  }, price: Number, discount: Number,
};

export const User = model('User', new Schema({
  username: text,
  email: { ...text, unique: true, lowercase: true },
  password: text,
  usertype: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  tokenVersion: { type: Number, default: 0 }
}));

export const Admin = model('Admin', new Schema({ banner: String, categories: [String] }));
export const Product = model('Product', new Schema({
  title: text, description: text, mainImg: text, carousel: [String], sizes: [String],
  category: text, gender: { type: String, enum: ['Men', 'Women', 'Unisex'], default: 'Unisex' },
  price: { type: Number, required: true, min: 0 }, discount: { type: Number, default: 0, min: 0, max: 100 }
}));
export const Cart = model('Cart', new Schema({ userId: String, productId: String, ...item }));
export const Order = model('Order', new Schema({
  userId: String,
  productId: String, ...item,
  note: { type: String, maxlength: 300 },
  name: text,
  email: text,
  mobile: text,
  address: text,
  pincode: text,
  paymentMethod: { type: String, enum: ['COD', 'Bank transfer', 'E-wallet', 'Netbanking'], required: true },
  orderDate: { type: Date, default: Date.now }, deliveryDate: Date,
  orderStatus: { type: String, enum: ['order placed', 'in transit', 'delivered', 'cancelled'], default: 'order placed' }
}));
export const Review = model('Review', new Schema({
  productId: String, userId: String, username: String,
  rating: { type: Number, required: true, min: 1, max: 5 }, comment: { ...text, maxlength: 500 }
}, { timestamps: true }));
