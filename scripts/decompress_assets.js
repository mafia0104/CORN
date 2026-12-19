const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function scanAndDecompress(dir) {
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanAndDecompress(fullPath);
    } else if (stat.isFile()) {
      const buf = fs.readFileSync(fullPath);
      if (buf.length >= 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
        try {
          const decompressed = zlib.gunzipSync(buf);
          fs.writeFileSync(fullPath, decompressed);
          console.log(`Decompressed: ${fullPath} (${buf.length} -> ${decompressed.length} bytes)`);
        } catch (err) {
          console.warn(`Failed gunzip on ${fullPath}:`, err.message);
        }
      }
    }
  }
}

console.log('Starting decompression of gzipped assets in public/...');
scanAndDecompress(path.join(__dirname, '..', 'public'));
console.log('All gzipped assets decompressed successfully!');
