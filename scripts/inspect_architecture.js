const fs = require('fs');
const bundle = fs.readFileSync('reverse_engineering/bundles/main.76ceb4644b28bd9c30b5.js', 'utf8');

// Find sections definition
const secIdx = bundle.indexOf('sections:');
if (secIdx !== -1) {
  console.log('--- sections:');
  console.log(bundle.substring(secIdx - 100, secIdx + 600));
}

// Find router definition
const routeIdx = bundle.indexOf('router');
if (routeIdx !== -1) {
  console.log('--- router:');
  console.log(bundle.substring(routeIdx - 50, routeIdx + 400));
}

// Find store definition
const storeIdx = bundle.indexOf('currentSection:');
if (storeIdx !== -1) {
  console.log('--- store:');
  console.log(bundle.substring(storeIdx - 100, storeIdx + 400));
}
