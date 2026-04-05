import fs from 'fs';
const contents = fs.readFileSync('seed_error.log', 'utf16le');
console.log(contents);
