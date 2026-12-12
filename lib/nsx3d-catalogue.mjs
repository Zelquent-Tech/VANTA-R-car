// Plain data for the real-time 3D NSX viewer. Shared by the React viewer (lib/nsx3d-config.js)
// and scripts/nsx-model-check.mjs. Nothing here draws a car: the viewer only ever loads the
// genuine 2017 Acura NSX GLB described by MODEL. If that file is absent, the viewer shows a
// fallback message and the photographic viewer stays available.

export const MODEL = {
  folder: 'public/models/acura-nsx-2017',
  filename: 'nsx-2017.glb',
  url: '/models/acura-nsx-2017/nsx-2017.glb',          // public URL of the file above
  licenceFile: 'LICENCE.txt',                            // must sit next to the GLB
  // The viewer scales the model so its longest horizontal side is this many scene units
  // (the real car is about 4.49 m long) and drops it onto the floor, centred.
  targetLength: 4.5,
  // Extra yaw (degrees) if the supplied GLB does not face +Z. Required orientation: nose toward +Z, Y up.
  rotationYDeg: 0,
};

// The ONLY materials the paint switcher is allowed to touch (case-insensitive match on material name).
// Every painted exterior panel (body, doors, bonnet, roof, mirror caps, spoiler, bumpers) must use one of them.
export const PAINT_MATERIALS = ['NSX_Body_Paint'];

// Never recoloured by the viewer. They must exist as their own materials so paint changes cannot reach them.
export const FIXED_MATERIALS = [
  { name: 'NSX_Wheels',         note: 'wheel faces and rims' },
  { name: 'NSX_Tyres',          note: 'tyre rubber and sidewalls' },
  { name: 'NSX_Brake_Discs',    note: 'discs / rotors' },
  { name: 'NSX_Brake_Calipers', note: 'calipers' },
  { name: 'NSX_Glass',          note: 'windscreen, windows, rear glass' },
  { name: 'NSX_Headlights',     note: 'headlight lenses and internals' },
  { name: 'NSX_Taillights',     note: 'taillight lenses and internals' },
  { name: 'NSX_Trim',           note: 'black plastic, grilles, vents, mirror stalks, badges' },
  { name: 'NSX_Carbon',         note: 'carbon-fibre parts (roof, diffuser, splitter)' },
  { name: 'NSX_Interior',       note: 'cabin (seen through the glass)' },
];

// Physically based paint recipes. `color` is sRGB. These are tuned starting points based on the
// swatches already used by the photographic viewer, not official Acura paint codes; adjust
// them once the real model is in place and judged under the studio lighting.
export const PAINTS = {
  'valencia-red-pearl':     { color: '#b0101f', metalness: 0.5,  roughness: 0.3,  clearcoat: 1, clearcoatRoughness: 0.04, sheen: 0.55, sheenColor: '#ff5d4d', sheenRoughness: 0.4 },
  '130r-white':             { color: '#eef0f1', metalness: 0.12, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.3,  sheenColor: '#ffffff', sheenRoughness: 0.5 },
  'berlina-black':          { color: '#0a0b0d', metalness: 0.45, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.03, sheen: 0,    sheenColor: '#000000', sheenRoughness: 0.5 },
  'nouvelle-blue-pearl':    { color: '#1a3d92', metalness: 0.6,  roughness: 0.3,  clearcoat: 1, clearcoatRoughness: 0.04, sheen: 0.5,  sheenColor: '#5a8cff', sheenRoughness: 0.4 },
  'source-silver-metallic': { color: '#b8bcc1', metalness: 0.85, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0,    sheenColor: '#ffffff', sheenRoughness: 0.5 },
};

// Camera. Angles are degrees around the car (0 = looking at the nose from the front, 90 = car's right side,
// 180 = rear, -90 = car's left side); `polar` is degrees down from straight up.
export const CAMERA = {
  target: [0, 0.5, 0],
  fov: 28, fovNarrow: 38,
  polar: 82,
  minPolar: 35, maxPolar: 87,
  minDistance: 4.2, maxDistance: 13,
  defaultView: 'front-three-quarter',
};
export const VIEWS = [
  { id: 'front',               label: 'Front',   full: 'Front',                azimuth: 0,    scale: 0.86 },
  { id: 'front-three-quarter', label: 'Front ¾', full: 'Front three-quarter',  azimuth: 38,   scale: 0.98 },
  { id: 'right',               label: 'Right',   full: 'Right side',           azimuth: 90,   scale: 1.0 },
  { id: 'rear-three-quarter',  label: 'Rear ¾',  full: 'Rear three-quarter',   azimuth: 142,  scale: 0.98 },
  { id: 'rear',                label: 'Rear',    full: 'Rear',                 azimuth: 180,  scale: 0.86 },
  { id: 'left',                label: 'Left',    full: 'Left side',            azimuth: -90,  scale: 1.0 },
];
