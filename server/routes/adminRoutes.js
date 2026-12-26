import { Router } from 'express';
import { auth, adminOnly } from '../middleware/auth.js';
import { stats } from '../controllers/adminController.js';
import { users } from '../controllers/userController.js';
import { orders, setStatus } from '../controllers/orderController.js';
import { createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { setBanner } from '../controllers/bannerController.js';

const r = Router();
const admin = [auth, adminOnly];
r.get('/admin/stats', admin, stats);
r.get('/admin/users', admin, users);
r.get('/admin/orders', admin, orders);
r.patch('/admin/orders/:id', admin, setStatus);
r.post('/admin/products', admin, createProduct);
r.put('/admin/products/:id', admin, updateProduct);
r.delete('/admin/products/:id', admin, deleteProduct);
r.put('/admin/banner', admin, setBanner);
export default r;
