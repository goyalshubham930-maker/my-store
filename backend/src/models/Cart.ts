import mongoose, { Document, Schema, Types } from 'mongoose';

interface ICartItem {
  product: Types.ObjectId;
  quantity: number;
  unitPrice: number;
}

export interface ICart extends Document {
  customer: Types.ObjectId;
  items: ICartItem[];
}

const cartItemSchema = new Schema<ICartItem>({
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true, min: 1 },
  unitPrice: { type: Number, required: true }
});

const cartSchema = new Schema<ICart>(
  {
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: { type: [cartItemSchema], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model<ICart>('Cart', cartSchema);
