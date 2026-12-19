const fs = require('fs');
const bundle = fs.readFileSync('public/main.76ceb4644b28bd9c30b5.js', 'utf8');

let pos = 0;
while ((pos = bundle.indexOf('.gltf', pos)) !== -1) {
  console.log('--- .gltf at', pos);
  console.log(bundle.substring(Math.max(0, pos - 150), pos + 100));
  pos += 5;
}
