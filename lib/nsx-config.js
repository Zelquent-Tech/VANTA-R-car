// UI-facing helpers for the NSX configurator. Which photographs exist comes from
// lib/nsx-manifest.json, written by scripts/nsx-manifest.mjs (run before dev and build).
import manifest from './nsx-manifest.json';
import { COLOURS, ANGLES, photoKey } from './nsx-catalogue.mjs';

export { COLOURS, ANGLES };

export const VEHICLE = {
  name: '2017 Acura NSX',
  specs: [
    { label: 'Powertrain', value: 'Twin-turbo V6 hybrid' },
    { label: 'Output', value: '573 hp' },
    { label: 'Drive', value: 'All-wheel drive' },
  ],
};

export const photoFor = (colourId, angleId) => manifest.photos[photoKey(colourId, angleId)] || null;
export const backgroundFor = (colourId) => manifest.backgrounds[colourId] || null;

// Exterior angles that have a photograph for this colour (the shared interior does not count).
export const exteriorCount = (colourId) =>
  ANGLES.filter((a) => !a.shared && photoFor(colourId, a.id)).length;
export const colourAvailable = (colourId) => exteriorCount(colourId) > 0;
export const angleAvailable = (colourId, angleId) => !!photoFor(colourId, angleId);
