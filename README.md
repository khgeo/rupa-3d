# Rupa 3D Studio

A browser-based 3D asset builder for game-like maps of Cambodia: paddy rice at every growth stage, cashew, mango and tamarind trees from young to old with orchard layouts, other trees, rocks and pottery. It also turns images into 3D and imports GLB, OBJ, STL and Gaussian splats.

**Open it:** https://khgeo.github.io/rupa-3d/

*Rupa* comes from Khmer រូប (rup), meaning "form, figure, image".

![Rupa 3D Studio: a 4-year cashew tree with 250 fruits and red young leaves](docs/screenshots/cashew-tree.jpg)

<table>
<tr>
<td width="50%"><img src="docs/screenshots/cashew-closeup.jpg" alt="Close-up inside the cashew crown: photo leaves, red young leaves, cashew apples with nuts, photo bark"></td>
<td width="50%"><img src="docs/screenshots/rice-hill.jpg" alt="One rice hill at milk stage with green grains, long jasmine grain shape"></td>
</tr>
<tr>
<td align="center"><sub>Inside the cashew crown: photo leaves, young leaves, apples with nuts, photo bark</sub></td>
<td align="center"><sub>One rice hill at the milk stage (green grains)</sub></td>
</tr>
</table>

<table>
<tr>
<td width="50%"><img src="docs/screenshots/mango-tree.jpg" alt="Rupa 3D Studio: a 10-year mango tree with 110 fruits and mixed young leaves"></td>
<td width="50%"><img src="docs/screenshots/in-khgis.jpg" alt="Mango and cashew trees from Rupa 3D standing on Google Satellite imagery in KHGIS"></td>
</tr>
<tr>
<td align="center"><sub>A 10-year mango tree with 110 fruits</sub></td>
<td align="center"><sub>Sent to KHGIS: mango and cashew trees on satellite imagery, seen from the side</sub></td>
</tr>
</table>

## Features

- **Rice:** germination → stubble stages (matching `RICE_SPEC` in [cambodia-3d](https://github.com/khgeo/cambodia-3d)), single plant, hill or field views, grain shapes and awns. Hills are upright and vase-shaped, with leaf sheaths wrapping the lower stems and wide leaves; mature plants stay yellow-green under golden drooping panicles; stubble is short and cut, with ragged sheaths and green ratoon shoots; and a **Cut bundles (harvest)** stage lays tied sheaves with golden heads on the field.
- **Trees:** EZ-Tree-style growth with photo bark and leaf cards. Cashew has age, trunk form, red new-leaf flush, textured apples and nuts, and 1 / 3×3 / 5×5 orchard views. Mango has age and trunk form too, with photo leaves crowded in whorls at the shoot ends, drooping red or tan young leaves, photo bark and bunches of mangoes hanging on long stalks. Tamarind has a broad dense crown of photo leaves (feathery pinnate), grey blocky bark and bunches of brown beaded pods with a photo skin. Sugar palm (age up to 60 years) has a tall egg-shaped crown of star-like fans split into stiff narrow leaflets with a real leaf photo, on long pale stalks; the youngest fans point up and older ones hang with yellowing tips, above a long skirt of dead brown leaves, a slim pale-grey photo-bark trunk that is tan at the foot and often leans, and bunches of black fruit with orange caps. Coconut (age up to 60 years) has about 25 arched feather fronds with hundreds of separate narrow leaflets held forward and down in a V (real leaf photo), the youngest upright and older ones hanging with yellowing tips, a dark fibrous crown with bunches of green and yellow coconuts, and a tall slender curving ringed trunk. Four shade and timber species (age up to 60 years, with trunk forms): **Shade tree** (dense broad crown, heavy flared trunk, photo leaves and bark), **Dipterocarp (chheuteal)** (tall straight trunk with pale grey bark flaking in pink-tan plates, broad umbrella crown of big oval leaves from a real leaf photo, golden young leaves, hanging two-winged fruits from a photo), **Neem (sdao)** (multi-stem vase, pale knobby bark, feathery leaves) and **Rain tree (ampil barang)** (twisted dark trunk, wide crown of fine leaves).
- **Rocks:** fractured blocks cut by random cleavage planes, with chipped edges, straight cracks, bedding ledges, crevice shading and moss or lichen on the upward faces. Stones: sandstone, laterite, granite, limestone, basalt. Shapes: boulder, block, flat slab, standing stone, wedge. Moss and roughness sliders.
- **Plant from one photo** (Image → Shape: Plant): the photo is cut into its leaves (thin stems separate them), each leaf is turned upright as its own texture and rebuilt as a curved 3D blade on a stem, with leaves alternating front and back so the plant has depth while still matching the photo from the front.
- **Send to Cambodia 3D and KHGIS** (Export menu): saves the current model (reduced to 50k faces if larger) into this browser's storage shared with [Cambodia 3D](https://khgeo.github.io/cambodia-3d/), where Digitize → Model places it on the map, and with the [KHGIS web app](https://khgeo.github.io/KHGIS/), where the 3D Models pane lists it: click Place It, then click the map. The KHGIS desktop app imports Rupa's Export → GLB file in the same pane. Works on khgeo.github.io, not inside Claude.
- **Reduce faces** (Property): shrink any model or import to 5k / 20k / 50k / 100k faces for game maps (meshoptimizer; UV seams kept).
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
- Mango leaf, leaf whorl and bark photos supplied by the author
- Tamarind leaf and pod photos supplied by the author
- Sugar palm leaf and trunk photos supplied by the author
- Chheuteal leaf and winged-fruit photos supplied by the author
