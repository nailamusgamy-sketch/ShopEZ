import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import routes from './routes/index.js';

const app = express();
app.use(cors(), express.json());
app.use('/api', routes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  const status = err.status || (['ValidationError', 'CastError'].includes(err.name) ? 400 : err.code === 11000 ? 409 : 500);
  res.status(status).json({ message: err.code === 11000 ? 'Email already registered' : err.message });
});

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB tersambung');
  app.listen(process.env.PORT || 8000, () => console.log(`Server di http://localhost:${process.env.PORT || 8000}`));
} catch (error) {
  console.error('Gagal tersambung:', error.message);
}
