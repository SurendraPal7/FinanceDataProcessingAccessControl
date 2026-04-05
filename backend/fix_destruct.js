import fs from 'fs';
import path from 'path';

const fixFile = (file) => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/const\s+\{([^}]+)\}\s*=\s*require\(['"]([^'"]+)['"]\);/g, (match, vars, importPath) => {
    let p = importPath;
    if (p.startsWith('.') && !p.endsWith('.js')) p += '.js';
    return `import { ${vars.trim()} } from '${p}';`;
  });
  // Also check `const X = require(...)` across newlines if any, but they are all destructured.
  fs.writeFileSync(file, content, 'utf8');
};

fixFile(path.join(process.cwd(), 'src/routes/users.routes.js'));
fixFile(path.join(process.cwd(), 'src/routes/transactions.routes.js'));
fixFile(path.join(process.cwd(), 'src/routes/dashboard.routes.js'));
fixFile(path.join(process.cwd(), 'src/routes/auth.routes.js'));

console.log('Fixed destructured imports');
