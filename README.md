# Pioneer – Corn. Revolutionized. (Clone & Reverse Engineering)

A fully self-contained local clone and reverse-engineering of the award-winning 3D WebGL interactive experience [cornrevolution.resn.global](https://cornrevolution.resn.global/), originally built by digital creative agency **Resn** for Pioneer / Corteva Agriscience.

Engineered and cloned using **REA** ([morluto/rea](https://github.com/morluto/rea)), AST analysis, and Chrome DevTools Protocol inspection.

---

## 🌽 Quick Start

### Prerequisites
- Node.js (v18+)

### Run Locally
```bash
# Start the local streaming server
npm start
# or
node server.js
```

Open your browser to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🏗 Project Architecture

```
corn/
├── public/                     # All assets served locally (100% offline self-contained)
│   ├── index.html              # Main HTML entry point with WebGL detection
│   ├── loader.*.js             # Webpack runtime & asset bootstrapper (patched for local CDN)
│   ├── main.*.js               # Main application bundle (GSAP animations, Three.js scenes)
│   ├── vendors~main.*.js       # Vendors bundle (Three.js r102, dependencies)
│   ├── models/                 # GLTF 2.0 3D Models (cobb_test, hair, KERNAL)
│   ├── images/                 # Stalk models, icons, textures, UI overlays
│   ├── compressed/             # S3TC & ASTC compressed KTX textures (decompressed from gzip)
│   ├── fonts/                  # MSDF font atlases and WOFF/TTF typography (Manifold, Gilroy)
│   └── svg/                    # SVG sprite sheets
├── reverse_engineering/        # Extracted source maps, AST artifacts, and manifests
│   ├── desktop_manifest.json   # Full decoded asset manifest (textures, models, audio)
│   └── bundles/                # Original downloaded CloudFront bundles & sourcemaps
├── scripts/                    # Automation scripts used during reverse engineering
│   ├── download_all_assets.js  # Asset scraper from CloudFront CDN
│   ├── decompress_assets.js    # GZIP decompressor for raw KTX texture binaries
│   ├── patch_bundles.js        # Bundler re-writer for local path resolution
│   └── extract_manifest.js     # Webpack module 120 sandbox evaluator
├── server.js                   # Node HTTP server with MIME types for KTX, GLTF, BIN, WOFF2
└── package.json
```

---

## 🔬 Tech Stack Highlights

- **WebGL Engine:** Three.js r102
- **Animation:** GSAP (TweenLite, Timeline, EasePack)
- **Typography:** MSDF (Multi-Channel Signed Distance Field)
- **Textures:** KTX (S3TC for desktop, ASTC for mobile)
- **3D Assets:** GLTF 2.0 with separate `.bin` vertex buffers
- **Post-Processing:** Multi-pass GLSL shaders (FXAA, Depth-of-Field, Vignette, Color Grading)
