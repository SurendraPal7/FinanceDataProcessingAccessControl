import Transaction from '../models/Transaction.js';

export const getSummary = async () => {
  const result = await Transaction.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
      },
    },
  ]);

  let income = 0;
  let expense = 0;

  result.forEach(item => {
    if (item._id === 'income') income = item.total;
    if (item._id === 'expense') expense = item.total;
  });

  return {
    totalIncome: income,
    totalExpenses: expense,
    netBalance: income - expense,
  };
};

export const getCategoryTotals = async () => {
  const result = await Transaction.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { type: '$type', category: '$category' },
        total: { $sum: '$amount' },
      },
    },
    { $sort: { total: -1 } },
  ]);

  return result.map(item => ({
    type: item._id.type,
    category: item._id.category,
    total: item.total,
  }));
};

export const getMonthlyTrends = async () => {
  const result = await Transaction.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
      },
    },
    { $sort: { '_id.year': -1, '_id.month': -1 } },
  ]);

  // Restructure to easy format
  const trendsMap = {};

  result.forEach(item => {
    const key = `${item._id.year}-${item._id.month.toString().padStart(2, '0')}`;
    if (!trendsMap[key]) {
      trendsMap[key] = { month: key, income: 0, expense: 0 };
    }
    if (item._id.type === 'income') trendsMap[key].income += item.total;
    if (item._id.type === 'expense') trendsMap[key].expense += item.total;
  });

  return Object.values(trendsMap).slice(0, 6); // Last 6 months
};
