const https = require('https');
const fs = require('fs');
const path = require('path');

const candidates = [
  'models/landing/cobb_test.gltf',
  'models/landing/hair.gltf',
  'models/kernel/KERNAL.gltf',
  'images/stalk/stalk_rigged3.gltf',
  'assets/bg_pot.gltf',
  'assets/pot3.gltf',
  'SingleStalk12_db.gltf'
];

async function checkUrl(relPath) {
  const url = 'https://d1hl9u9k5hiqxp.cloudfront.net/' + relPath;
  return new Promise((resolve) => {
    https.get(url, (res) => {
      console.log(relPath, '-> status:', res.statusCode, 'size:', res.headers['content-length']);
      if (res.statusCode === 200) {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const gltf = JSON.parse(data);
            const bins = (gltf.buffers || []).map(b => b.uri);
            console.log('   Buffers:', bins);
            resolve({ path: relPath, gltf, bins });
          } catch(e) {
            console.log('   (Not JSON or binary GLTF)');
            resolve({ path: relPath });
          }
        });
      } else {
        resolve(null);
      }
    }).on('error', err => {
      console.error(relPath, err.message);
      resolve(null);
    });
  });
}

(async () => {
  for (const c of candidates) {
    await checkUrl(c);
  }
})();
