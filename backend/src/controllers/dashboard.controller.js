import catchAsync from '../utils/catchAsync.js';
import * as dashboardService from '../services/dashboard.service.js';
import Transaction from '../models/Transaction.js';

export const getSummary = catchAsync(async (req, res, next) => {
  const summary = await dashboardService.getSummary();
  res.status(200).json({
    success: true,
    data: summary,
  });
});

export const getCategories = catchAsync(async (req, res, next) => {
  const categories = await dashboardService.getCategoryTotals();
  res.status(200).json({
    success: true,
    data: categories,
  });
});

export const getTrends = catchAsync(async (req, res, next) => {
  const trends = await dashboardService.getMonthlyTrends();
  res.status(200).json({
    success: true,
    data: trends,
  });
});

export const getRecent = catchAsync(async (req, res, next) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const recent = await Transaction.find({ isDeleted: false })
    .sort({ date: -1 })
    .skip(skip)
    .limit(limit)
    .populate('createdBy', 'name email');

  const total = await Transaction.countDocuments({ isDeleted: false });

  res.status(200).json({
    success: true,
    data: recent,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    }
  });
});
