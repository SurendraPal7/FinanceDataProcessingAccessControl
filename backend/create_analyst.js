import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
import User from './src/models/User.js';

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const exists = await User.findOne({ email: 'analyst@finance.com' });
    if (!exists) {
      await User.create({
        name: 'Financial Analyst',
        email: 'analyst@finance.com',
        password: 'Analyst@1234',
        role: 'analyst'
      });
      console.log("Analyst user seeded successfully!");
    } else {
      console.log("Analyst user already exists.");
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
run();
