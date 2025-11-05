import mongoose, { Schema, Document } from 'mongoose';

export interface IReferral extends Document {
  referrerId: string;
  referredId: string;
  status: 'pending' | 'converted';
  creditsEarned: number;
  createdAt: Date;
  convertedAt?: Date;
}

const ReferralSchema: Schema = new Schema({
  referrerId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  referredId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'converted'],
    default: 'pending'
  },
  creditsEarned: {
    type: Number,
    default: 0,
    min: 0
  },
  convertedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

export default mongoose.model<IReferral>('Referral', ReferralSchema);