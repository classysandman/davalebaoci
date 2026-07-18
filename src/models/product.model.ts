import { Schema, model, type Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  photo: string;
  category: string;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    photo: { type: String, required: true },
    category: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const Product = model<IProduct>('Product', productSchema);