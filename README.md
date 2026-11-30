# Rupa 3D Studio

A browser-based 3D asset builder for game-like maps of Cambodia: paddy rice at every growth stage, cashew trees from young to old with orchard layouts, other trees, rocks and pottery. It also turns images into 3D and imports GLB, OBJ, STL and Gaussian splats.

**Open it:** https://khgeo.github.io/rupa-3d/

*Rupa* comes from Khmer រូប (rup), meaning "form, figure, image".

## Features

- **Rice:** germination → stubble stages (matching `RICE_SPEC` in [cambodia-3d](https://github.com/khgeo/cambodia-3d)), single plant, hill or field views, grain shapes and awns.
- **Trees:** EZ-Tree-style growth with photo bark and leaf cards. Cashew has age, trunk form, red new-leaf flush, textured apples and nuts, and 1 / 3×3 / 5×5 orchard views.
- **Photo → 3D with AI** (Image → Engine):
  - **TRELLIS.2 (free):** Microsoft's open image-to-3D model running on its free Hugging Face demo. One photo gives a textured 3D model in about 1–3 minutes; there may be a queue and a daily GPU limit. A free [Hugging Face token](https://huggingface.co/settings/tokens) raises the limit.
  - **Tripo (your API key):** Tripo's v3 API with your own key from Tripo's developer platform (paid credits). If Tripo blocks browser requests, deploy `proxy/tripo-proxy.js` as a free Cloudflare Worker and paste its URL into *Proxy*.
  - **Game size:** AI models are reduced to 5k / 20k / 50k faces (meshoptimizer, UV seams kept), so they can go into Cambodia 3D. *Property → Reduce faces* does the same for any model or import.
  - Keys stay in your browser (local storage), never in the exported files. The AI engines work on the GitHub page, not inside Claude.
- **Crops:** cassava (one to three stems, red or green petioles, palmate leaves; growth from young to tall) and bok choy, as one plant or a 3 × 3 row patch with soil.
- **Your own textures:** upload or paste (Ctrl/⌘+V) leaf, bark and fruit photos.
- **Live preview** while you adjust settings; press **Generate** to save the model to Assets.
- **Import:** GLB, OBJ, STL, mesh PLY, and Gaussian splats (PLY, SPZ, SPLAT, KSPLAT, SOG) via [Spark](https://github.com/sparkjsdev/spark). You can also drag files onto the viewer.
- **Export:** GLB in real-world metres (multi-material, normal and AO maps), OBJ + MTL + textures, and STL. Splats export as the original file.
- English / ខ្មែរ interface.

## Run locally

It is a single `index.html` file. It needs the internet to load three.js r180 (and Spark for splats) from a CDN. Serve the folder, e.g. `python3 -m http.server`, and open http://localhost:8000. Opening the file directly may block module loading.

## Credits

- [three.js](https://threejs.org) r180, MIT
- [Spark](https://github.com/sparkjsdev/spark) Gaussian splat renderer by World Labs, MIT
- Bark and twig textures from an [EZ-Tree](https://github.com/dgreenheck/ez-tree) export, MIT
- Cashew leaf, new-leaf and fruit photos supplied by the author
