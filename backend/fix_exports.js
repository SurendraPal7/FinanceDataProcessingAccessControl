import fs from 'fs';
import path from 'path';

// Fix catchAsync.js
let file = path.join(process.cwd(), 'src/utils/catchAsync.js');
let cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace('export default ; => {', 'export default fn => {');
fs.writeFileSync(file, cnt, 'utf8');

// Fix users.routes.js
file = path.join(process.cwd(), 'src/routes/users.routes.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace('export default ;', 'export default router;');
fs.writeFileSync(file, cnt, 'utf8');

// Fix transactions.routes.js
file = path.join(process.cwd(), 'src/routes/transactions.routes.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace('export default ;', 'export default router;');
fs.writeFileSync(file, cnt, 'utf8');

// Fix dashboard.routes.js
file = path.join(process.cwd(), 'src/routes/dashboard.routes.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace('export default ;', 'export default router;');
fs.writeFileSync(file, cnt, 'utf8');

// Fix auth.routes.js
file = path.join(process.cwd(), 'src/routes/auth.routes.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace('export default ;', 'export default router;');
fs.writeFileSync(file, cnt, 'utf8');

// Fix User.js
file = path.join(process.cwd(), 'src/models/User.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace("export default ;.model('User', userSchema);", "export default mongoose.model('User', userSchema);");
fs.writeFileSync(file, cnt, 'utf8');

// Fix Transaction.js
file = path.join(process.cwd(), 'src/models/Transaction.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace("export default ;.model('Transaction', transactionSchema);", "export default mongoose.model('Transaction', transactionSchema);");
fs.writeFileSync(file, cnt, 'utf8');

// Fix error.middleware.js
file = path.join(process.cwd(), 'src/middleware/error.middleware.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace('export default ;', 'export default errorHandler;');
fs.writeFileSync(file, cnt, 'utf8');

// Fix db.js
file = path.join(process.cwd(), 'src/config/db.js');
cnt = fs.readFileSync(file, 'utf8');
cnt = cnt.replace('export default ;', 'export default connectDB;');
fs.writeFileSync(file, cnt, 'utf8');

console.log("Fixed exports");
