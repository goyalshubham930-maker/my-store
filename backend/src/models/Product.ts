import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  brand: string;
  category: Types.ObjectId;
  subcategory?: string;
  mrp: number;
  sellingPrice: number;
  discountPercentage: number;
  stockQuantity: number;
  unit: string;
  sku: string;
  image: string;
  images: string[];
  rating: number;
  isFeatured: boolean;
  isActive: boolean;
  vendor: Types.ObjectId;
  popularity: number;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    subcategory: String,
    mrp: { type: Number, required: true },
    sellingPrice: { type: Number, required: true },
    discountPercentage: { type: Number, required: true, default: 0 },
    stockQuantity: { type: Number, required: true, default: 0 },
    unit: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    image: { type: String, required: true },
    images: { type: [String], default: [] },
    rating: { type: Number, default: 4.2 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    vendor: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    popularity: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>('Product', productSchema);
