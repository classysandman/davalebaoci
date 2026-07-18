import { Router, type Request, type Response } from 'express';
import { productService } from '../services/product.service.js';
import { validate } from '../middlewares/validate.middleware.js';
import { checkAdmin } from '../middlewares/checkAdmin.middleware.js';
import { createProductSchema, updateProductSchema } from '../validations/product.validation.js';

const router = Router();


router.post('/', validate(createProductSchema), async (req: Request, res: Response) => {
  try {
    const product = await productService.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create product', error: (err as Error).message });
  }
});


router.get('/', async (_req: Request, res: Response) => {
  try {
    const products = await productService.getAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: (err as Error).message });
  }
});


router.get('/:id', async (req: Request<{ id: string }>, res: Response) => {
  try {
    const product = await productService.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch product', error: (err as Error).message });
  }
});


router.put(
  '/:id',
  checkAdmin,
  validate(updateProductSchema),
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const product = await productService.update(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (err) {
      res.status(500).json({ message: 'Failed to update product', error: (err as Error).message });
    }
  }
);


router.delete('/:id', checkAdmin, async (req: Request<{ id: string }>, res: Response) => {
  try {
    const product = await productService.remove(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted', product });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: (err as Error).message });
  }
});

export default router;