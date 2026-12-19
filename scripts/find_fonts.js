const fs = require('fs');
const loader = fs.readFileSync('reverse_engineering/bundles/loader.76ceb4644b28bd9c30b5.js', 'utf8');

const regex = /https:\/\/d1hl9u9k5hiqxp\.cloudfront\.net\/fonts\/[a-zA-Z0-9_\-\.\/]+/g;
let m;
const fonts = new Set();
while ((m = regex.exec(loader)) !== null) {
  fonts.add(m[0]);
}
console.log('Font URLs found:', fonts.size);
fonts.forEach(f => console.log(' ', f));
