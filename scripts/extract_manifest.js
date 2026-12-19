const fs = require('fs');
const vm = require('vm');

const loaderCode = fs.readFileSync('reverse_engineering/bundles/loader.76ceb4644b28bd9c30b5.js', 'utf8');

const fakeDoc = {
  createElement: () => ({ setAttribute: () => {}, style: {} }),
  head: { appendChild: () => {} },
  body: { appendChild: () => {} },
  addEventListener: () => {},
  removeEventListener: () => {}
};

const fakeWin = {
  document: fakeDoc,
  navigator: { userAgent: 'Mozilla/5.0 Chrome/120.0.0.0' },
  performance: { now: () => Date.now() },
  location: { href: 'https://cornrevolution.resn.global/' },
  addEventListener: () => {},
  removeEventListener: () => {},
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval,
  Date: Date,
  Math: Math,
  Array: Array,
  Object: Object,
  String: String,
  Number: Number,
  RegExp: RegExp,
  Promise: Promise,
  Map: Map,
  Set: Set,
  console: console
};
fakeWin.window = fakeWin;
fakeWin.self = fakeWin;

// Intercept i(i.s=365)
const target = 'var u=s;i(i.s=365)}';
const replacement = 'window.__webpack_require__ = i; window.__webpack_modules = t; var u=s;}';

const instrumented = loaderCode.replace(target, replacement);

vm.createContext(fakeWin);
try {
  vm.runInContext(instrumented, fakeWin);
  console.log('Loader runtime initialized successfully!');
  const req = fakeWin.__webpack_require__;
  const mod120 = req(120);
  console.log('Module 120 exports:');
  const manifestFn = mod120.default || mod120.a || mod120;
  console.log(typeof manifestFn);
  if (typeof manifestFn === 'function') {
    const desktopManifest = manifestFn(false);
    const mobileManifest = manifestFn(true);
    fs.writeFileSync('reverse_engineering/desktop_manifest.json', JSON.stringify(desktopManifest, null, 2));
    fs.writeFileSync('reverse_engineering/mobile_manifest.json', JSON.stringify(mobileManifest, null, 2));
    console.log('Desktop manifest saved! Keys:', Object.keys(desktopManifest));
    if (desktopManifest.compressed) {
      console.log('Compressed textures count:', desktopManifest.compressed.length);
      console.log('Sample compressed textures:', desktopManifest.compressed.slice(0, 5));
    }
    if (desktopManifest.models) {
      console.log('Models count:', desktopManifest.models.length);
      console.log('Sample models:', desktopManifest.models);
    }
  } else {
    console.log('mod120:', mod120);
  }
} catch(e) {
  console.error('Error:', e.message);
  console.error(e.stack);
}
