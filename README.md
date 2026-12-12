# VANTA R (Next.js)

Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000  (configurator at /, Explore at /explore)
    npm run build && npm start

## Steps
Power → Aero → Colours → Wheels → Interior → Finish, then "View in 3D"
(also available from any step).

## Where things are
- app/            pages, layout and CSS
- components/     Configurator, Explore, nsx/ (photographic Acura NSX viewer)
- lib/options.js  Power and Aero names, figures and prices (placeholder concept data)
- lib/nsx-catalogue.mjs, lib/nsx-config.js   NSX colours, angles and photo paths
- scripts/nsx-manifest.mjs   lists which NSX photos exist (runs before dev/build)
- lib/configurator.js  step animations

"View in 3D" opens the NSX viewer, which has a **3D / Photos** switch. The Photos side is a photographic 2017 Acura NSX viewer (five factory colours, six views).
Add photographs under public/cars/acura-nsx-2017/ and run `npm run nsx:assets`;
see ASSET-CHECKLIST.md for exact file names and sizes.
Car photos load from images.higgs.ai, so an internet connection is required.

## Real-time 3D NSX (model slot)

The 3D tab (React Three Fiber) is built and waits for a genuine 2017 Acura NSX model. **No model is
included.** Put it at `public/models/acura-nsx-2017/nsx-2017.glb` with a `LICENCE.txt` beside it, then run
`npm run nsx:model`. Without it the 3D tab shows a fallback and the Photos tab keeps working.
Exact requirements and material names: `docs/NSX-3D-MODEL.md`.
