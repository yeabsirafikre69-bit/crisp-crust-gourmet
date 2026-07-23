import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  name: string;
  phone: string;
  passwordHash: string;
  loyaltyPoints: number;
  savedAddresses: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true },
    phone: { type: String, default: '(555) 000-0000' },
    passwordHash: { type: String, required: true },
    loyaltyPoints: { type: Number, default: 100 },
    savedAddresses: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const User = model<IUser>('User', UserSchema);
