const fs = require('fs');
const path = require('path');
const https = require('https');

const cdnBase = 'https://d1hl9u9k5hiqxp.cloudfront.net/';
const outDir = path.join(__dirname, '..', 'public');

function ensureDir(filePath) {
  const dirname = path.dirname(filePath);
  if (!fs.existsSync(dirname)) {
    fs.mkdirSync(dirname, { recursive: true });
  }
}

function downloadFile(relPath) {
  const url = cdnBase + relPath.replace(/^\//, '');
  const dest = path.join(outDir, relPath.replace(/^\//, ''));
  ensureDir(dest);

  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    return Promise.resolve({ path: relPath, status: 'cached' });
  }

  return new Promise((resolve) => {
    const req = https.get(url, (res) => {
      if (res.statusCode !== 200) {
        // console.warn('Failed:', relPath, res.statusCode);
        resolve({ path: relPath, status: res.statusCode });
        return;
      }
      const stream = fs.createWriteStream(dest);
      res.pipe(stream);
      stream.on('finish', () => {
        stream.close();
        resolve({ path: relPath, status: 200, size: fs.statSync(dest).size });
      });
    });
    req.on('error', (err) => {
      resolve({ path: relPath, status: err.message });
    });
  });
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'reverse_engineering', 'desktop_manifest.json'), 'utf8'));

  const filesToDownload = new Set();

  // 1. Textures & other from manifest
  (manifest.textures || []).forEach(t => filesToDownload.add(t.url));
  (manifest.other || []).forEach(t => filesToDownload.add(t.url));

  // 2. Compressed textures (download s3tc and astc formats)
  (manifest.compressed || []).forEach(t => {
    filesToDownload.add(t.url.replace('[format]', 's3tc'));
    filesToDownload.add(t.url.replace('[format]', 'astc'));
  });

  // 3. Models and their bin files
  const models = [
    'models/landing/cobb_test.gltf',
    'models/landing/cobb_test.bin',
    'models/landing/hair.gltf',
    'models/landing/hair.bin',
    'models/kernel/KERNAL.gltf',
    'models/kernel/KERNAL.bin',
    'images/stalk/stalk_rigged3.gltf',
    'images/stalk/stalk_rigged3.bin',
    'assets/bg_pot.gltf',
    'assets/bg_pot.bin',
    'assets/pot3.gltf',
    'assets/pot3.bin'
  ];
  models.forEach(m => filesToDownload.add(m));

  // 4. Bundles & favicons
  const bundles = [
    'loader.76ceb4644b28bd9c30b5.js',
    'main.76ceb4644b28bd9c30b5.js',
    'vendors~main.76ceb4644b28bd9c30b5.js',
    'test0.76ceb4644b28bd9c30b5.js',
    'images/spinner.png',
    'images/overlay-bg.jpg',
    'images/rotate-icon.png',
    'favicon/apple-touch-icon.png',
    'favicon/favicon-32x32.png',
    'favicon/favicon-16x16.png',
    'favicon/site.webmanifest',
    'favicon/safari-pinned-tab.svg',
    'favicon/favicon.ico',
    'fb.jpg',
    'tw.jpg'
  ];
  bundles.forEach(b => filesToDownload.add(b));

  console.log(`Starting download of ${filesToDownload.size} assets into public/...`);
  let count = 0;
  let successCount = 0;
  let totalBytes = 0;

  for (const f of filesToDownload) {
    const res = await downloadFile(f);
    count++;
    if (res.status === 200 || res.status === 'cached') {
      successCount++;
      if (res.size) totalBytes += res.size;
    } else {
      console.log(`[${count}/${filesToDownload.size}] Failed: ${f} (${res.status})`);
    }
  }

  console.log(`Download complete! ${successCount}/${filesToDownload.size} assets saved (${(totalBytes / 1024 / 1024).toFixed(2)} MB newly downloaded).`);
}

main();
