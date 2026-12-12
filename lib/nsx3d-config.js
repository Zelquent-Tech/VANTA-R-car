// UI-facing helpers for the 3D NSX viewer. Whether the GLB exists is decided at build/dev time by
// scripts/nsx-model-check.mjs (written to lib/nsx-model.json), so the browser never probes for a missing file.
import status from './nsx-model.json';
export { MODEL, PAINT_MATERIALS, FIXED_MATERIALS, PAINTS, CAMERA, VIEWS } from './nsx3d-catalogue.mjs';

export const MODEL_STATUS = status;           // { present, bytes?, reason?, ... }
export const modelPresent = () => !!status.present;
