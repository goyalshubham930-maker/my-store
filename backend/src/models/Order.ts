import mongoose, { Document, Schema, Types } from 'mongoose';

export type OrderStatus = 'Pending' | 'Confirmed' | 'Packed' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

interface IOrderItem {
  product: Types.ObjectId;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  vendor: Types.ObjectId;
}

export interface IOrder extends Document {
  customer: Types.ObjectId;
  items: IOrderItem[];
  deliveryCharges: number;
  tax: number;
  totalAmount: number;
  paymentMethod: 'COD' | 'Stripe' | 'Razorpay';
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  orderStatus: OrderStatus;
  deliveryAddress: string;
  contactNumber: string;
  orderNumber: string;
}

const orderItemSchema = new Schema<IOrderItem>({
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  subtotal: { type: Number, required: true },
  vendor: { type: Schema.Types.ObjectId, ref: 'User', required: true }
});

const orderSchema = new Schema<IOrder>(
  {
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [orderItemSchema], required: true },
    deliveryCharges: { type: Number, default: 20 },
    tax: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['COD', 'Stripe', 'Razorpay'], default: 'COD' },
    paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
    orderStatus: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Packed', 'Out for Delivery', 'Delivered', 'Cancelled'],
      default: 'Pending'
    },
    deliveryAddress: { type: String, required: true },
    contactNumber: { type: String, required: true },
    orderNumber: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

export default mongoose.model<IOrder>('Order', orderSchema);
