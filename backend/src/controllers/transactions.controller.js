import Transaction from '../models/Transaction.js';
import catchAsync from '../utils/catchAsync.js';

export const createTransaction = catchAsync(async (req, res, next) => {
  req.body.createdBy = req.user.id; // comes from protect middleware
  const transaction = await Transaction.create(req.body);

  res.status(201).json({
    success: true,
    data: transaction,
  });
});

export const getTransactions = catchAsync(async (req, res, next) => {
  const { type, category, startDate, endDate, page = 1, limit = 10, search } = req.query;

  // Build query
  const query = { isDeleted: false };

  if (type) query.type = type;
  if (category) query.category = category;
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  // Search feature for notes and category
  if (search) {
    query.$or = [
      { category: { $regex: search, $options: 'i' } },
      { notes: { $regex: search, $options: 'i' } },
    ];
  }

  // Pagination
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const total = await Transaction.countDocuments(query);
  const transactions = await Transaction.find(query)
    .populate('createdBy', 'name email')
    .sort({ date: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    data: transactions,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
    },
  });
});

export const getTransaction = catchAsync(async (req, res, next) => {
  const transaction = await Transaction.findOne({ _id: req.params.id, isDeleted: false }).populate(
    'createdBy',
    'name email'
  );

  if (!transaction) {
    return res.status(404).json({ success: false, message: 'Transaction not found' });
  }

  res.status(200).json({
    success: true,
    data: transaction,
  });
});

export const updateTransaction = catchAsync(async (req, res, next) => {
  let transaction = await Transaction.findOne({ _id: req.params.id, isDeleted: false });

  if (!transaction) {
    return res.status(404).json({ success: false, message: 'Transaction not found' });
  }

  transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: transaction,
  });
});

// Soft delete
export const deleteTransaction = catchAsync(async (req, res, next) => {
  let transaction = await Transaction.findOne({ _id: req.params.id, isDeleted: false });

  if (!transaction) {
    return res.status(404).json({ success: false, message: 'Transaction not found' });
  }

  transaction.isDeleted = true;
  await transaction.save();

  res.status(200).json({
    success: true,
    data: {},
  });
});
