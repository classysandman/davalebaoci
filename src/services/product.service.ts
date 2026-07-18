import { Product, type IProduct } from '../models/product.model.js';

export const productService = {
  async create(data: Partial<IProduct>): Promise<IProduct> {
    return Product.create(data);
  },

  async getAll(): Promise<IProduct[]> {
    return Product.find();
  },

  async getById(id: string): Promise<IProduct | null> {
    return Product.findById(id);
  },

  async update(id: string, data: Partial<IProduct>): Promise<IProduct | null> {
    return Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async remove(id: string): Promise<IProduct | null> {
    return Product.findByIdAndDelete(id);
  },
};