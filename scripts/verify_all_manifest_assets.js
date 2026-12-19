const fs = require('fs');
const path = require('path');

const manifest = JSON.parse(fs.readFileSync('reverse_engineering/desktop_manifest.json', 'utf8'));
const publicDir = path.join(__dirname, '..', 'public');

let missing = 0;
let total = 0;

function checkFile(relPath) {
  total++;
  const full = path.join(publicDir, relPath);
  if (!fs.existsSync(full)) {
    missing++;
    console.warn('MISSING:', relPath);
  }
}

(manifest.textures || []).forEach(t => checkFile(t.url));
(manifest.other || []).forEach(t => checkFile(t.url));
(manifest.compressed || []).forEach(t => {
  checkFile(t.url.replace('[format]', 's3tc'));
});

console.log(`Verification: ${total - missing}/${total} files present in public/. Missing: ${missing}`);
