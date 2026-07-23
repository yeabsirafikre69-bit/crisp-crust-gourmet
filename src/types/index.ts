export type CategoryType = 'all' | 'burgers' | 'pizzas' | 'sides' | 'combos' | 'drinks' | 'desserts';

export type TagType = 'Chef Special' | 'Best Seller' | 'Spicy' | 'Vegetarian' | 'Gluten Free' | 'New';

export interface OptionChoice {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  required: boolean;
  maxSelect?: number;
  options: OptionChoice[];
}

export interface FoodItem {
  id: string;
  name: string;
  category: CategoryType;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  calories: number;
  prepTimeMinutes: number;
  tags: TagType[];
  image: string;
  customizationGroups?: CustomizationGroup[];
  isAvailable: boolean;
}

export interface SelectedCustomization {
  groupId: string;
  groupTitle: string;
  selectedOptionIds: string[];
  selectedOptionNames: string[];
  extraCost: number;
}

export interface CartItem {
  cartId: string;
  foodItem: FoodItem;
  quantity: number;
  selectedCustomizations: SelectedCustomization[];
  specialInstructions?: string;
  unitPrice: number;
  totalPrice: number;
}

export type OrderStatus = 'received' | 'preparing' | 'in_oven' | 'out_for_delivery' | 'delivered' | 'cancelled';

export type OrderType = 'delivery' | 'pickup' | 'dine_in';

export interface DriverInfo {
  name: string;
  phone: string;
  vehicle: string;
  photo: string;
  rating: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  orderType: OrderType;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tip: number;
  tax: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDeliveryTime: string;
  paymentMethod: 'telebirr' | 'cbe_birr' | 'card' | 'apple_pay' | 'cash';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  driver?: DriverInfo;
  statusHistory: {
    status: OrderStatus;
    timestamp: string;
    note: string;
  }[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  savedAddresses: string[];
  loyaltyPoints: number;
  favoriteItemIds: string[];
  orders: Order[];
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  itemOrdered: string;
  verifiedPurchase: boolean;
}

export interface Coupon {
  code: string;
  discountPercentage?: number;
  fixedDiscount?: number;
  minSpend: number;
  description: string;
  freeDelivery?: boolean;
}
