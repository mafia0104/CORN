const fs = require('fs');
const bundle = fs.readFileSync('reverse_engineering/bundles/main.76ceb4644b28bd9c30b5.js', 'utf8');

// Find occurrences of compressed or manifest
const idx = bundle.indexOf('compressed');
if (idx !== -1) {
  console.log('Snippet around compressed:\n', bundle.substring(Math.max(0, idx - 200), idx + 400));
}

const idxFormat = bundle.indexOf('getFormat');
if (idxFormat !== -1) {
  console.log('\nSnippet around getFormat:\n', bundle.substring(Math.max(0, idxFormat - 100), idxFormat + 400));
}
