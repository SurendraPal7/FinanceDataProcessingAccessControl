import express from 'express';
import { ROLES } from '../utils/constants.js';
import { getSummary,
  getCategories,
  getTrends,
  getRecent, } from '../controllers/dashboard.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect);

// All roles
router.get('/summary', getSummary);
router.get('/recent', getRecent);

// Analyst + Admin only
router.get('/categories', authorize(ROLES.ADMIN, ROLES.ANALYST), getCategories);
router.get('/trends', authorize(ROLES.ADMIN, ROLES.ANALYST), getTrends);

export default router;
