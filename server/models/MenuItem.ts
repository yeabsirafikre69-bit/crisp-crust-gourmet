import { Schema, model, Document } from 'mongoose';

export interface ICustomizationOption {
  id: string;
  name: string;
  extraPrice: number;
}

export interface ICustomizationGroup {
  name: string;
  required: boolean;
  minSelect?: number;
  maxSelect?: number;
  options: ICustomizationOption[];
}

export interface IMenuItem extends Document {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  prepTime: string;
  calories: number;
  rating: number;
  reviewCount: number;
  isPopular?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  customizationGroups: ICustomizationGroup[];
}

const CustomizationOptionSchema = new Schema<ICustomizationOption>({
  id: { type: String, required: true },
  name: { type: String, required: true },
  extraPrice: { type: Number, required: true, default: 0 },
});

const CustomizationGroupSchema = new Schema<ICustomizationGroup>({
  name: { type: String, required: true },
  required: { type: Boolean, default: false },
  minSelect: { type: Number, default: 0 },
  maxSelect: { type: Number, default: 1 },
  options: [CustomizationOptionSchema],
});

const MenuItemSchema = new Schema<IMenuItem>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    prepTime: { type: String, default: '10-15 mins' },
    calories: { type: Number, default: 450 },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 120 },
    isPopular: { type: Boolean, default: false },
    isSpicy: { type: Boolean, default: false },
    isVegetarian: { type: Boolean, default: false },
    customizationGroups: [CustomizationGroupSchema],
  },
  { timestamps: true }
);

export const MenuItem = model<IMenuItem>('MenuItem', MenuItemSchema);
