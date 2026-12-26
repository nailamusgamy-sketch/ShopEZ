import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { home } from '../controllers/bannerController.js';
import { products, product, related, reviews, addReview, recommendations } from '../controllers/productController.js';

const r = Router();
r.get('/home', home);
r.get('/products', products);
r.get('/products/:id', product);
r.get('/products/:id/related', related);
r.get('/products/:id/reviews', reviews);
r.post('/products/:id/reviews', auth, addReview);
r.get('/recommendations', auth, recommendations);
export default r;
