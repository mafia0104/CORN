const fs = require('fs');
let code = fs.readFileSync('public/vendors~main.76ceb4644b28bd9c30b5.js', 'utf8');

// Find FileLoader.prototype.load
// In Three.js minified:
// FileLoader = ...
// load: function(url, onLoad, onProgress, onError) { ... }
const target = 'load:function(t,e,n,r){';
const pos = code.indexOf(target);
console.log('pos of target:', pos);

if (pos !== -1) {
  const replacement = 'load:function(t,e,n,r){console.log("[FileLoader Loading]:", t);';
  code = code.replace(target, replacement);
  fs.writeFileSync('public/vendors~main.76ceb4644b28bd9c30b5.js', code);
  console.log('Successfully patched FileLoader.load!');
} else {
  // Let's find FileLoader in the bundle
  const flPos = code.indexOf('FileLoader');
  console.log('FileLoader snippet:\n', code.substring(flPos, flPos + 300));
}
