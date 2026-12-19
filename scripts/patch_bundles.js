const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');
const files = [
  'loader.76ceb4644b28bd9c30b5.js',
  'main.76ceb4644b28bd9c30b5.js',
  'vendors~main.76ceb4644b28bd9c30b5.js',
  'test0.76ceb4644b28bd9c30b5.js'
];

files.forEach(f => {
  const filePath = path.join(publicDir, f);
  if (!fs.existsSync(filePath)) return;
  let code = fs.readFileSync(filePath, 'utf8');
  const count = (code.match(/https:\/\/d1hl9u9k5hiqxp\.cloudfront\.net\//g) || []).length;
  code = code.replace(/https:\/\/d1hl9u9k5hiqxp\.cloudfront\.net\//g, '/');
  fs.writeFileSync(filePath, code);
  console.log(`Patched ${f}: ${count} occurrences replaced.`);
});

console.log('Bundle patching complete!');
