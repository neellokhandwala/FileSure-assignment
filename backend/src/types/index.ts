import { Request } from 'express';

export interface User {
  _id: string;
  email: string;
  password: string;
  referralCode: string;
  referredBy?: string;
  credits: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Purchase {
  _id: string;
  userId: string;
  amount: number;
  productName: string;
  isFirstPurchase: boolean;
  createdAt: Date;
}

export interface Referral {
  _id: string;
  referrerId: string;
  referredId: string;
  status: 'pending' | 'converted';
  creditsEarned: number;
  createdAt: Date;
  convertedAt?: Date;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}