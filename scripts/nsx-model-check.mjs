// Checks for the genuine 2017 Acura NSX GLB and writes lib/nsx-model.json, so the 3D viewer knows
// whether a model is installed without probing for a missing file in the browser.
//   node scripts/nsx-model-check.mjs            quiet; runs before dev and build
//   node scripts/nsx-model-check.mjs --report   prints the full validation report (npm run nsx:model)
// The script never creates, converts or substitutes a model. It only reads the GLB's JSON header.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODEL, PAINT_MATERIALS, FIXED_MATERIALS } from '../lib/nsx3d-catalogue.mjs';

const base = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const report = process.argv.includes('--report');
const file = path.join(base, MODEL.folder, MODEL.filename);
const out = path.join(base, 'lib/nsx-model.json');
const log = (...a) => { if (report) console.log(...a); };
const write = (o) => fs.writeFileSync(out, JSON.stringify(o, null, 2) + '\n');

if (!fs.existsSync(file)) {
  write({ present: false, reason: 'not-installed' });
  console.log(`[nsx-3d] No model at ${MODEL.folder}/${MODEL.filename}; the 3D tab will show its fallback. See docs/NSX-3D-MODEL.md.`);
  process.exit(0);
}

const bytes = fs.statSync(file).size;
let json;
try {
  const b = fs.readFileSync(file);
  if (b.length < 20 || b.toString('ascii', 0, 4) !== 'glTF') throw new Error('not a binary glTF (.glb) file');
  const version = b.readUInt32LE(4);
  if (version !== 2) throw new Error(`unsupported glTF version ${version}`);
  const len = b.readUInt32LE(12);
  if (b.toString('ascii', 16, 20) !== 'JSON') throw new Error('first chunk is not JSON');
  json = JSON.parse(b.toString('utf8', 20, 20 + len));
} catch (e) {
  write({ present: false, reason: 'invalid', detail: String(e.message || e) });
  console.warn(`[nsx-3d] ${MODEL.filename} is not a valid GLB (${e.message}); the 3D tab will show its fallback.`);
  process.exit(0);
}

const materials = (json.materials || []).map((m) => m.name || '(unnamed)');
const lower = new Set(materials.map((n) => n.toLowerCase()));
const paintFound = PAINT_MATERIALS.filter((n) => lower.has(n.toLowerCase()));
const fixedMissing = FIXED_MATERIALS.map((f) => f.name).filter((n) => !lower.has(n.toLowerCase()));
const ext = json.extensionsUsed || [];
const warnings = [];
if (!paintFound.length) warnings.push(`no body-paint material named ${PAINT_MATERIALS.join(' / ')}: colour switching will not work`);
if (ext.includes('KHR_texture_basisu')) warnings.push('uses KTX2/Basis textures, which this viewer does not load; export textures as WebP/JPEG/PNG');
if (bytes > 25 * 1024 * 1024) warnings.push(`file is ${(bytes / 1048576).toFixed(1)} MB; aim for 15 MB or less (Draco/meshopt + 2K textures)`);
if (!fs.existsSync(path.join(base, MODEL.folder, MODEL.licenceFile))) warnings.push(`no ${MODEL.licenceFile} next to the model; add the licence/attribution text`);
const names = new Set((json.nodes || []).map((n) => (n.name || '').toLowerCase()));

write({ present: true, bytes, paintFound: paintFound.length > 0, materials: materials.length });
console.log(`[nsx-3d] Model installed: ${MODEL.filename} (${(bytes / 1048576).toFixed(1)} MB), ${materials.length} materials.`);
warnings.forEach((w) => console.warn(`[nsx-3d] WARNING: ${w}`));

if (report) {
  log('\nMaterials in the file:'); materials.forEach((n) => log('  -', n));
  log('\nBody paint (required):', paintFound.length ? `found ${paintFound.join(', ')}` : 'MISSING');
  log('Fixed parts (recommended, never recoloured):');
  FIXED_MATERIALS.forEach((f) => log(`  ${lower.has(f.name.toLowerCase()) ? '[x]' : '[ ]'} ${f.name}`));
  log('\nExtensions:', ext.join(', ') || 'none', '| meshes:', (json.meshes || []).length, '| images:', (json.images || []).length, '| nodes:', names.size);
  if (fixedMissing.length) log('\nNote: wheels/tyres/glass that share a material with the paint would be recoloured, so keep them separate.');
  log(warnings.length ? '\nResult: fix the warnings above.' : '\nResult: OK');
}
