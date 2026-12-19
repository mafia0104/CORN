const fs = require('fs');
const path = require('path');

const bundlesDir = path.join(__dirname, '..', 'reverse_engineering', 'bundles');
const files = ['loader.76ceb4644b28bd9c30b5.js', 'main.76ceb4644b28bd9c30b5.js', 'vendors~main.76ceb4644b28bd9c30b5.js'];
const assetSet = new Set();

const assetRegex = /['"]([^'"]+\.(?:gltf|glb|bin|png|jpg|jpeg|webp|ktx|mp3|wav|ogg|json|fnt|svg|hdr|exr))['"]/g;

files.forEach(f => {
  const filePath = path.join(bundlesDir, f);
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  let match;
  while ((match = assetRegex.exec(content)) !== null) {
    const val = match[1];
    // filter out common code artifacts or long text
    if (!val.includes('\n') && !val.includes(' ') && val.length < 150) {
      assetSet.add(val);
    }
  }
});

console.log('Total assets found:', assetSet.size);
const sorted = Array.from(assetSet).sort();
fs.writeFileSync(path.join(__dirname, '..', 'reverse_engineering', 'found_assets.json'), JSON.stringify(sorted, null, 2));
console.log('Saved to found_assets.json');
sorted.forEach(a => console.log(' - ' + a));
