import { Schema, model, Document } from 'mongoose';

export interface IOrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  selectedCustomizations?: {
    groupName: string;
    optionName: string;
    extraPrice: number;
  }[];
}

export interface IOrder extends Document {
  orderId: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    userId?: string;
  };
  items: IOrderItem[];
  deliveryAddress: string;
  orderType: 'delivery' | 'pickup';
  status: 'pending' | 'received' | 'in_kitchen' | 'preparing' | 'in_oven' | 'out_for_delivery' | 'delivered' | 'cancelled';
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: string;
  estimatedDeliveryMinutes: number;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  menuItemId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, default: 1 },
  selectedCustomizations: [
    {
      groupName: String,
      optionName: String,
      extraPrice: Number,
    },
  ],
});

const OrderSchema = new Schema<IOrder>(
  {
    orderId: { type: String, required: true, unique: true },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      userId: { type: String },
    },
    items: [OrderItemSchema],
    deliveryAddress: { type: String, required: true },
    orderType: { type: String, enum: ['delivery', 'pickup'], default: 'delivery' },
    status: {
      type: String,
      enum: ['pending', 'received', 'in_kitchen', 'preparing', 'in_oven', 'out_for_delivery', 'delivered', 'cancelled'],
      default: 'received',
    },
    subtotal: { type: Number, required: true },
    tax: { type: Number, required: true },
    deliveryFee: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    paymentMethod: { type: String, default: 'card' },
    estimatedDeliveryMinutes: { type: Number, default: 25 },
  },
  { timestamps: true }
);

export const Order = model<IOrder>('Order', OrderSchema);
