// Plain data about the NSX configurator: colours, angles and where each photograph lives.
// Shared by the React UI (via lib/nsx-config.js) and scripts/nsx-manifest.mjs.
// To add a colour or angle, add it here and run `npm run nsx:assets`.

export const ROOT = 'cars/acura-nsx-2017'; // under /public

// 2017 Acura NSX factory colours (Acura/Honda press material, 2016–17).
// `composite: true` means the car photos are transparent cut-outs that need
// /public/backgrounds/<background>.(webp|avif) behind them. Leave false for complete
// studio photographs that already include their own background.
export const COLOURS = [
  { id: 'valencia-red-pearl',   name: 'Valencia Red Pearl',     swatch: '#8f1426', background: 'valencia-red-studio',  composite: false },
  { id: '130r-white',           name: '130R White',             swatch: '#eceeef', background: '130r-white-studio',    composite: false },
  { id: 'berlina-black',        name: 'Berlina Black',          swatch: '#16171a', background: 'berlina-black-studio', composite: false },
  { id: 'nouvelle-blue-pearl',  name: 'Nouvelle Blue Pearl',    swatch: '#1d3f86', background: 'nouvelle-blue-studio', composite: false },
  { id: 'source-silver-metallic', name: 'Source Silver Metallic', swatch: '#b4b8bd', background: 'source-silver-studio', composite: false },
];

export const ANGLES = [
  { id: 'front',               label: 'Front',      full: 'Front' },
  { id: 'front-three-quarter', label: 'Front ¾',    full: 'Front three-quarter' },
  { id: 'side',                label: 'Side',       full: 'Side' },
  { id: 'rear-three-quarter',  label: 'Rear ¾',     full: 'Rear three-quarter' },
  { id: 'rear',                label: 'Rear',       full: 'Rear' },
  { id: 'interior',            label: 'Interior',   full: 'Interior', shared: true }, // one photo for every colour
];

export const EXTS = ['webp', 'avif'];

// Manifest keys and expected file stems (extension added by the script)
export const photoKey = (colourId, angleId) => (angleId === 'interior' ? 'interior' : `${colourId}/${angleId}`);
export const photoStem = (colourId, angleId) =>
  angleId === 'interior' ? `${ROOT}/interior` : `${ROOT}/${colourId}/${angleId}`;
export const backgroundStem = (colour) => `backgrounds/${colour.background}`;

export const SPEC = { width: 2400, height: 1350 }; // 16:9 target for every car photograph
export const BACKGROUND_SPEC = { width: 2560, height: 1440 };
