import mongoose, { Schema, Document } from 'mongoose';

export interface IPurchase extends Document {
  userId: string;
  amount: number;
  productName: string;
  isFirstPurchase: boolean;
  createdAt: Date;
}

const PurchaseSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  productName: {
    type: String,
    required: true,
    trim: true
  },
  isFirstPurchase: {
    type: Boolean,
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.model<IPurchase>('Purchase', PurchaseSchema);