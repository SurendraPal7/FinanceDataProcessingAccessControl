import fs from 'fs';
import path from 'path';

const getAllJSFiles = (dirPath, arrayOfFiles) => {
  const files = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      if (file !== 'node_modules' && file !== 'frontend') {
        arrayOfFiles = getAllJSFiles(dirPath + "/" + file, arrayOfFiles);
      }
    } else {
      if (file.endsWith('.js') && file !== 'convertToES6.js') {
        arrayOfFiles.push(path.join(dirPath, file));
      }
    }
  });

  return arrayOfFiles;
};

const jsFiles = getAllJSFiles(process.cwd());

jsFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Convert const X = require('y') to import X from 'y'
  // and destructured: const { X } = require('y') to import { X } from 'y'
  content = content.replace(/const\s+(.*?)\s*=\s*require\(['"](.*?)['"]\);?/g, (match, p1, p2) => {
    let importPath = p2;
    // adding extension for local files
    if (importPath.startsWith('.') && !importPath.endsWith('.js')) {
      importPath += '.js';
    }
    return `import ${p1} from '${importPath}';`;
  });

  // Convert module.exports = X to export default X
  content = content.replace(/module\.exports\s*=\s*(.*?);?/g, 'export default $1;');

  // Convert exports.X = to export const X =
  content = content.replace(/exports\.([a-zA-Z0-9_]+)\s*=\s*/g, 'export const $1 = ');

  fs.writeFileSync(file, content, 'utf8');
});

console.log('Conversion Complete!');
