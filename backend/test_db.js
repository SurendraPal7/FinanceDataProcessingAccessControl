import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log("MONGO_URI is:", process.env.MONGO_URI);

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected successfully");
    process.exit(0);
  } catch (err) {
    import fs from 'fs';
    fs.writeFileSync('db_err.json', JSON.stringify({ message: err.message, stack: err.stack }));
    process.exit(1);
  }
};
connect();
