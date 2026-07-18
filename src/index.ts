import express from 'express';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import productRoutes from './routes/product.routes.js';

const app = express();

app.use(express.json());
app.use('/api/products', productRoutes);

async function start() {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

start();