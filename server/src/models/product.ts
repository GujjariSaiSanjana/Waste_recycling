import { Schema, model } from 'mongoose';

export interface IProduct {
  productId: string;
  wasteId:   string;
  name:      string;
}

const ProductSchema = new Schema<IProduct>({
  productId: { type: String, required: true, unique: true },
  wasteId:   { type: String, required: true },
  name:      { type: String, required: true }
});

export default model<IProduct>('Product', ProductSchema);