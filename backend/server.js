import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './src/config/db.js';
import errorHandler from './src/middleware/error.middleware.js';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// HTTP request logging in DEV
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Route files
import auth from './src/routes/auth.routes.js';
import users from './src/routes/users.routes.js';
import transactions from './src/routes/transactions.routes.js';
import dashboard from './src/routes/dashboard.routes.js';

// Mount routers
app.use('/api/auth', auth);
app.use('/api/users', users);
app.use('/api/transactions', transactions);
app.use('/api/dashboard', dashboard);

// Base route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Finance Data Processing Backend API' });
});

// Use error handler middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

export default app;
