# 2017 Acura NSX: 3D model slot

The real-time 3D viewer is fully built, but **no NSX model is included**. Until a genuine model is
installed, the 3D tab shows a "coming soon" message and the photographic viewer is used instead.
The viewer never draws, substitutes or recolours any other vehicle.

## Where the file goes

| What | Exact path |
|------|------------|
| Model | `public/models/acura-nsx-2017/nsx-2017.glb` |
| Licence / attribution | `public/models/acura-nsx-2017/LICENCE.txt` |

(Path and name are set in `lib/nsx3d-catalogue.mjs` → `MODEL`.)

Then run `npm run nsx:model` (validates the file and refreshes `lib/nsx-model.json`) and restart
`npm run dev`, or just run `npm run build`. Presence of the file is decided at dev/build time so the
browser never requests a missing file.

## Model requirements

- A genuine **2017 (or later) Acura NSX (NC1)**, exterior at minimum. Not a similar-looking supercar.
- **One binary glTF (`.glb`)**, ideally 15 MB or less (hard warning above 25 MB).
  Draco and meshopt compression both work (the Draco decoder is bundled in `public/draco/`).
  **KTX2/Basis textures are not supported**; use embedded WebP, JPEG or PNG at 2048 px or less.
- **Orientation:** nose toward **+Z**, **Y up**, real-world scale in metres (any origin: the viewer
  centres the car, drops it on the floor and scales its length to 4.5 units). If the nose points
  elsewhere, set `MODEL.rotationYDeg` in `lib/nsx3d-catalogue.mjs`.
- **Only the car** in the file: no ground plane, backdrop, shadow-catcher, lights or cameras
  (they would distort the automatic framing).
- Rough budget: 150k to 400k triangles for the exterior, and no more than about 15 materials.
- Baked ambient occlusion (an `aoMap`) and a normal map on the paint material are kept.
  The paint's base-colour texture is ignored, because the viewer supplies the colour.

## Required material names

Material names are matched case-insensitively. **Every painted exterior panel must use the same
paint material.** Fixed parts must be separate materials so paint changes can never reach them.

| Material | Used for | Recoloured? |
|----------|----------|-------------|
| **`NSX_Body_Paint`** (required) | body, doors, bonnet, roof panel, mirror caps, bumpers, spoiler | **Yes, the only one** |
| `NSX_Wheels` | wheel faces / rims | never |
| `NSX_Tyres` | tyre rubber and sidewalls | never |
| `NSX_Brake_Discs` | discs / rotors | never |
| `NSX_Brake_Calipers` | calipers | never |
| `NSX_Glass` | windscreen, windows, rear glass | never |
| `NSX_Headlights` | headlight lenses and internals | never |
| `NSX_Taillights` | taillight lenses and internals | never |
| `NSX_Trim` | black plastics, grilles, vents, mirror stalks, badges | never |
| `NSX_Carbon` | carbon-fibre roof, diffuser, splitter | never |
| `NSX_Interior` | cabin seen through the glass | never |

Only `NSX_Body_Paint` is mandatory; the rest are recommended. If your file uses different names,
change `PAINT_MATERIALS` in `lib/nsx3d-catalogue.mjs` (that list is the only thing the paint
switcher is ever allowed to touch).

### Preparing a downloaded model (Blender)

1. Delete any floor, backdrop, lights and cameras. Apply all transforms (Ctrl+A).
2. Give all painted panels one shared material and name it `NSX_Body_Paint`; name the other materials as above.
3. Check that the nose faces +Z (Blender's -Y forward becomes +Z in glTF) with Y up.
4. Export glTF Binary (`.glb`) with Draco or meshopt compression and textures as WebP/JPEG.

## Licence

Put the model's licence and required attribution text in `LICENCE.txt` next to the GLB, and keep
the source URL and author there. CC-BY models require visible attribution. Also check that the
licence allows commercial use on a public website, and note that the Acura and Honda names and logos
are trademarks. (This is a practical checklist, not legal advice.)

## Checking it

```
npm run nsx:model     # lists materials, confirms NSX_Body_Paint, warns about size / KTX2 / missing licence
npm run dev           # open "View in 3D": the viewer now opens on the 3D tab
```

What the viewer guarantees once a model is installed: one GLB is loaded (never reloaded on colour
change); the five colours only change the `NSX_Body_Paint` material (colour, metalness, roughness,
clearcoat, pearl sheen) with a short ease; all other meshes, geometries and materials are untouched.

## Tuning the look

- Paint recipes (`PAINTS`) and camera presets / limits (`CAMERA`, `VIEWS`) are in `lib/nsx3d-catalogue.mjs`.
  The paint colours are starting points based on the existing swatches, **not official Acura paint codes**.
  Judge and adjust them under the studio lighting once the real model is in.
- Studio lighting (procedural softboxes, no external HDRI download) is in `components/nsx3d/NsxScene.jsx` → `Studio`.

## Known limitations

- No real NSX has been rendered yet, so the final look (and its closeness to your reference photographs) is unverified.
  Quality depends mainly on the model and its textures.
- Ambient occlusion is the model's baked map plus a soft contact shadow; there is no screen-space AO pass.
- Pearl effects are approximated with PBR sheen. A two-tone finish needs a second paint material.
- The viewer was exercised in a headless browser with a throwaway test file containing boxes with the
  material names above (not shipped), covering switching, camera, limits and fallbacks. It has not been tested on
  real GPUs or phones.
