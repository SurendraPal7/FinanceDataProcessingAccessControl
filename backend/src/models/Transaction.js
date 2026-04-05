import mongoose from 'mongoose';
import { TRANSACTION_TYPES } from '../utils/constants.js';

const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Please add an amount'],
      // Positive validator
      min: [0.01, 'Amount must be positive'],
    },
    type: {
      type: String,
      required: [true, 'Please specify transaction type'],
      enum: Object.values(TRANSACTION_TYPES),
    },
    category: {
      type: String,
      required: [true, 'Please specify a category'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Please add a date'],
    },
    notes: {
      type: String,
      maxlength: [300, 'Notes cannot be more than 300 characters'],
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
transactionSchema.index({ date: -1 });
transactionSchema.index({ type: 1 });
transactionSchema.index({ category: 1 });
transactionSchema.index({ isDeleted: 1 });

export default mongoose.model('Transaction', transactionSchema);
