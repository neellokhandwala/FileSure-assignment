import express from 'express';
import { body } from 'express-validator';
import { authenticateToken } from '../middleware/auth';
import { getDashboard, makePurchase } from '../controllers/userController';

const router = express.Router();

router.get('/dashboard', authenticateToken, getDashboard);

router.post('/purchase', [
  authenticateToken,
  body('amount').isNumeric().isFloat({ min: 0.01 }),
  body('productName').isString().trim().isLength({ min: 1 })
], makePurchase);

export default router;