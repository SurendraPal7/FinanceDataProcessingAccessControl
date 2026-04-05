import express from 'express';
import { ROLES } from '../utils/constants.js';
import { getUsers,
  getUser,
  updateUser,
  deleteUser, } from '../controllers/users.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// All user routes are admin only
router.use(protect);
router.use(authorize(ROLES.ADMIN));

router.route('/').get(getUsers);
router.route('/:id').get(getUser).put(updateUser).delete(deleteUser);

export default router;
