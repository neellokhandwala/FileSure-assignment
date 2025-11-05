import { Response } from 'express';
import { AuthRequest } from '../types';
import User from '../models/User';
import Referral from '../models/Referral';
import Purchase from '../models/Purchase';

export const getDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const referrals = await Referral.find({ referrerId: userId }).populate('referredId', 'email');
    const totalReferred = referrals.length;
    const convertedUsers = referrals.filter(r => r.status === 'converted').length;
    const totalCreditsEarned = referrals.reduce((sum, r) => sum + r.creditsEarned, 0);

    res.json({
      user: {
        id: user._id,
        email: user.email,
        referralCode: user.referralCode,
        credits: user.credits
      },
      stats: {
        totalReferred,
        convertedUsers,
        totalCreditsEarned,
        referralLink: `${process.env.FRONTEND_URL}/register?r=${user.referralCode}`
      },
      referrals: referrals.map(r => ({
        id: r._id,
        referredUser: r.referredId,
        status: r.status,
        creditsEarned: r.creditsEarned,
        createdAt: r.createdAt,
        convertedAt: r.convertedAt
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const makePurchase = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const { amount, productName } = req.body;

    if (!amount || !productName) {
      return res.status(400).json({ error: 'Amount and product name are required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const existingPurchases = await Purchase.find({ userId });
    const isFirstPurchase = existingPurchases.length === 0;

    const purchase = new Purchase({
      userId,
      amount,
      productName,
      isFirstPurchase
    });

    await purchase.save();

    if (isFirstPurchase) {
      user.credits += 2;
      await user.save();

      if (user.referredBy) {
        const referrer = await User.findById(user.referredBy);
        if (referrer) {
          referrer.credits += 2;
          await referrer.save();

          await Referral.findOneAndUpdate(
            { referrerId: user.referredBy, referredId: userId },
            { 
              status: 'converted', 
              creditsEarned: 2, 
              convertedAt: new Date() 
            }
          );
        }
      }
    }

    res.json({
      purchase: {
        id: purchase._id,
        amount: purchase.amount,
        productName: purchase.productName,
        isFirstPurchase: purchase.isFirstPurchase
      },
      creditsEarned: isFirstPurchase ? 2 : 0,
      totalCredits: user.credits
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};