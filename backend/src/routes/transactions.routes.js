import express from 'express';
import { body } from 'express-validator';
import { ROLES, TRANSACTION_TYPES } from '../utils/constants.js';
import { createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction, } from '../controllers/transactions.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';

const router = express.Router();

router.use(protect);

const adminOnly = authorize(ROLES.ADMIN);

// Admin only POST and ALL roles GET list
router
  .route('/')
  .get(getTransactions)
  .post(
    adminOnly,
    [
      body('amount', 'Amount must be a positive number').isFloat({ min: 0.01 }),
      body('type', 'Invalid type').isIn(Object.values(TRANSACTION_TYPES)),
      body('category', 'Category is required').notEmpty(),
      body('date', 'Valid date is required').isISO8601(),
    ],
    validate,
    createTransaction
  );

router
  .route('/:id')
  .get(getTransaction)  // All roles
  .put(adminOnly, updateTransaction)
  .delete(adminOnly, deleteTransaction);

export default router;
