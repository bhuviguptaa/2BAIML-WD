const fs = require('fs');

// 1. CREATE a file
fs.writeFileSync('demo.txt', 'Hello');
console.log('File created');

// 2. READ the file
let data = fs.readFileSync('demo.txt', 'utf8');
console.log('File content:', data);

// 3. UPDATE the file (append content)
fs.appendFileSync('demo.txt', '\nWelcome to Node.js!');
console.log('File updated');

// Read updated content
data = fs.readFileSync('demo.txt', 'utf8');
console.log('Updated content:', data);

// 4. DELETE the file
fs.unlinkSync('demo.txt');
console.log('File deleted');