import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Load env vars
dotenv.config();

import User from './models/User.js';
import Transaction from './models/Transaction.js';
import { ROLES, TRANSACTION_TYPES, CATEGORIES } from './utils/constants.js';
import connectDB from './config/db.js';

// Connect to DB
const mongoURI = process.env.MONGO_URI
  ?.replace('${dbuser}', process.env.dbuser)
  ?.replace('${dbpass}', process.env.dbpass);

mongoose.connect(mongoURI || process.env.MONGO_URI);

const importData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Transaction.deleteMany();

    // Create Admin User
    const adminUser = await User.create({
      name: 'System Admin',
      email: process.env.ADMIN_SEED_EMAIL,
      password: process.env.ADMIN_SEED_PASSWORD,
      role: ROLES.ADMIN,
    });

    console.log('Admin User Seeded!');

    // Create Sample Transactions
    const sampleTransactions = [];
    
    // Spread over 3 months
    const today = new Date();
    
    for (let i = 0; i < 15; i++) {
      const type = Math.random() > 0.4 ? TRANSACTION_TYPES.EXPENSE : TRANSACTION_TYPES.INCOME;
      const category = type === TRANSACTION_TYPES.INCOME 
          ? 'salary' 
          : CATEGORIES[Math.floor(Math.random() * (CATEGORIES.length - 1)) + 1]; // Skip salary for expense

      const date = new Date(today);
      date.setDate(today.getDate() - Math.floor(Math.random() * 90)); // Past 90 days

      sampleTransactions.push({
        amount: Math.floor(Math.random() * 500) + 10,
        type,
        category,
        date,
        notes: `Sample transaction ${i}`,
        createdBy: adminUser._id,
      });
    }

    await Transaction.insertMany(sampleTransactions);
    
    console.log('Sample Transactions Seeded!');
    console.log('Data Imported successfully');
    process.exit();
  } catch (error) {
    console.error(`Error with seeding: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-i') {
  importData();
} else {
  importData();
}
