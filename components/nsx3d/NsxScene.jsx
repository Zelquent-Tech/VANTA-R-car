'use client';
// The real-time scene. Loaded lazily by Nsx3DViewer, and only when a genuine model is installed.
//
// Guarantees:
//  * exactly one GLB is ever loaded (MODEL.url); nothing here builds or substitutes a car;
//  * colour changes touch ONE material (PAINT_MATERIALS) and never swap or reload the model;
//  * the render loop is "demand": frames are drawn only while something is moving.
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer, ContactShadows, useGLTF, useProgress } from '@react-three/drei';
import * as THREE from 'three';
import { MODEL, PAINT_MATERIALS, PAINTS, CAMERA, VIEWS } from '@/lib/nsx3d-config';

const rad = THREE.MathUtils.degToRad;
const clamp = THREE.MathUtils.clamp;
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const prefersReduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Camera distance and field of view that keep the whole car in frame at any aspect ratio.
function fitFor(aspect) {
  const fov = aspect < 1 ? CAMERA.fovNarrow : CAMERA.fov;
  const need = aspect >= 1.6 ? 6.8 : 5.6;                  // scene width (m) that should fit across the view
  const byWidth = need / (2 * Math.tan(rad(fov) / 2) * Math.max(aspect, 0.2));
  const radius = Math.max(7.4, byWidth);
  return { fov, radius, min: CAMERA.minDistance, max: Math.max(CAMERA.maxDistance, radius * 1.25) };
}

/* ------------------------------------------------------------------ paint */

const paintState = (p) => ({
  color: new THREE.Color(p.color), sheenColor: new THREE.Color(p.sheenColor),
  metalness: p.metalness, roughness: p.roughness, clearcoat: p.clearcoat,
  clearcoatRoughness: p.clearcoatRoughness, sheen: p.sheen, sheenRoughness: p.sheenRoughness,
});
const NUMS = ['metalness', 'roughness', 'clearcoat', 'clearcoatRoughness', 'sheen', 'sheenRoughness'];
const applyState = (m, s) => {
  m.color.copy(s.color); m.sheenColor.copy(s.sheenColor);
  NUMS.forEach((k) => { m[k] = s[k]; });
};

// Re-materials ONLY the meshes that use a PAINT_MATERIALS entry with one shared physical paint material.
// Everything else keeps the exact material it shipped with.
function buildCar(gltfScene, initialColour) {
  const root = new THREE.Group();
  const model = gltfScene.clone(true);
  root.add(model);
  model.rotation.y = rad(MODEL.rotationYDeg);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3());
  const s = MODEL.targetLength / Math.max(size.x, size.z, 1e-6);
  model.scale.setScalar(s);
  model.position.set(-centre.x * s, -box.min.y * s, -centre.z * s);

  const wanted = PAINT_MATERIALS.map((n) => n.toLowerCase());
  const names = new Set();
  let paint = null;
  const swap = (m) => {
    names.add(m.name || '(unnamed)');
    if (!wanted.includes((m.name || '').toLowerCase())) return m;
    if (!paint) {
      paint = new THREE.MeshPhysicalMaterial({
        name: m.name, side: m.side,
        normalMap: m.normalMap, normalScale: m.normalScale ? m.normalScale.clone() : undefined,
        aoMap: m.aoMap, aoMapIntensity: m.aoMapIntensity,
      });
      applyState(paint, paintState(PAINTS[initialColour]));
      if (m.map) m.map.dispose();
      m.dispose();
    }
    return paint;
  };
  model.traverse((o) => {
    if (!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map(swap) : swap(o.material);
  });
  return { root, paint, names: [...names] };
}

function disposeTree(root, paint) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry?.dispose();
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
      if (!m) return;
      Object.values(m).forEach((v) => { if (v && v.isTexture) v.dispose(); });
      m.dispose();
    });
  });
  paint?.dispose();
}

function Car({ colourId, reduced, onLoaded }) {
  const { scene } = useGLTF(MODEL.url, '/draco/');
  const invalidate = useThree((s) => s.invalidate);
  const first = useRef(colourId);
  const built = useMemo(() => buildCar(scene, first.current), [scene]);
  const cur = useRef(paintState(PAINTS[first.current]));
  const tgt = useRef(paintState(PAINTS[first.current]));
  const timer = useRef(0);

  useEffect(() => { onLoaded({ paint: !!built.paint, names: built.names }); invalidate(); }, [built, onLoaded, invalidate]);

  // New paint = new target; the frame loop eases toward it. The model and every other material stay as they are.
  useEffect(() => {
    tgt.current = paintState(PAINTS[colourId]);
    if (reduced && built.paint) { cur.current = paintState(PAINTS[colourId]); applyState(built.paint, cur.current); }
    invalidate();
  }, [colourId, reduced, built, invalidate]);

  useFrame((_, dt) => {
    const m = built.paint; if (!m) return;
    const c = cur.current, t = tgt.current;
    const k = 1 - Math.exp(-7 * Math.min(dt, 0.05));
    let diff = 0;
    c.color.lerp(t.color, k); c.sheenColor.lerp(t.sheenColor, k);
    diff += Math.abs(c.color.r - t.color.r) + Math.abs(c.color.g - t.color.g) + Math.abs(c.color.b - t.color.b);
    NUMS.forEach((n) => { c[n] += (t[n] - c[n]) * k; diff += Math.abs(t[n] - c[n]); });
    if (diff < 0.0002) { c.color.copy(t.color); c.sheenColor.copy(t.sheenColor); NUMS.forEach((n) => { c[n] = t[n]; }); }
    else invalidate();
    applyState(m, c);
  });

  // Release GPU memory and the cached download when the 3D tab closes (delayed so React StrictMode's
  // simulated unmount in development doesn't throw the model away).
  useEffect(() => {
    clearTimeout(timer.current);
    return () => { timer.current = setTimeout(() => { disposeTree(built.root, built.paint); useGLTF.clear(MODEL.url); }, 500); };
  }, [built]);

  return <primitive object={built.root} />;
}

/* ------------------------------------------------------------------ studio */

function Studio() {
  return (
    <>
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#040404']} />
        <Lightformer form="rect" intensity={2.6} position={[0, 6, 0]} scale={[9, 9, 1]} />
        <Lightformer form="rect" intensity={1.8} position={[-7, 2, 1]} scale={[9, 1.6, 1]} />
        <Lightformer form="rect" intensity={1.8} position={[7, 2, 1]} scale={[9, 1.6, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[0, 2.5, -8]} scale={[10, 2.4, 1]} />
        <Lightformer form="rect" intensity={0.9} position={[0, 2.5, 8]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={0.35} position={[0, -3, 0]} scale={[12, 12, 1]} />
      </Environment>
    </>
  );
}

/* ------------------------------------------------------------------ camera */

const _o = new THREE.Vector3();
const _s = new THREE.Spherical();

function Rig({ cmd, reduced, onInteract }) {
  const { camera, size, invalidate } = useThree();
  const controls = useThree((s) => s.controls);
  const goal = useRef(null);
  const fit = useMemo(() => fitFor(size.width / Math.max(1, size.height)), [size.width, size.height]);

  useEffect(() => {
    camera.fov = fit.fov; camera.updateProjectionMatrix();
    if (controls) { controls.minDistance = fit.min; controls.maxDistance = fit.max; }
    invalidate();
  }, [fit, camera, controls, invalidate]);

  useEffect(() => {
    if (!controls) return;
    const stop = () => { goal.current = null; onInteract(); };
    controls.addEventListener('start', stop);
    return () => controls.removeEventListener('start', stop);
  }, [controls, onInteract]);

  useEffect(() => {
    if (!controls || !cmd) return;
    _s.setFromVector3(_o.copy(camera.position).sub(controls.target));
    let g;
    if (cmd.type === 'zoom') {
      g = { theta: _s.theta, phi: _s.phi, radius: clamp(_s.radius * cmd.factor, fit.min, fit.max) };
    } else {
      const v = VIEWS.find((x) => x.id === cmd.id) || VIEWS[1];
      g = { theta: rad(v.azimuth), phi: rad(CAMERA.polar), radius: clamp(fit.radius * v.scale, fit.min, fit.max) };
    }
    if (cmd.instant || reduced) {
      camera.position.setFromSpherical(_s.set(g.radius, g.phi, g.theta)).add(controls.target);
      controls.update();
    } else goal.current = g;
    invalidate();
  }, [cmd]); // eslint-disable-line react-hooks/exhaustive-deps

  useFrame((_, dt) => {
    const g = goal.current;
    if (!g || !controls) return;
    _s.setFromVector3(_o.copy(camera.position).sub(controls.target));
    const k = 1 - Math.exp(-6 * Math.min(dt, 0.05));
    const dTheta = wrapAngle(g.theta - _s.theta);
    _s.theta += dTheta * k; _s.phi += (g.phi - _s.phi) * k; _s.radius += (g.radius - _s.radius) * k;
    camera.position.setFromSpherical(_s).add(controls.target);
    controls.update();
    if (Math.abs(dTheta) < 0.002 && Math.abs(g.phi - _s.phi) < 0.002 && Math.abs(g.radius - _s.radius) < 0.01) goal.current = null;
    else invalidate();
  });
  return null;
}

/* ------------------------------------------------------------------ UI */

const Icon = ({ d }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const ICONS = {
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
  reset: 'M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', exit: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
};

function LoadingOverlay({ ready }) {
  const { progress } = useProgress();
  const p = Math.round(clamp(progress, 0, 100));
  return (
    <div className={'nsx3d-load' + (ready ? ' done' : '')} role="status" aria-hidden={ready || undefined}>
      <span>Loading the 2017 Acura NSX</span>
      <span className="nsx3d-bar"><i style={{ transform: `scaleX(${p / 100})` }} /></span>
      <small>{p}%</small>
    </div>
  );
}

export default function NsxScene({ colourId, colourName, onFatal }) {
  const wrap = useRef(null);
  const reduced = useMemo(prefersReduced, []);
  const [cmd, setCmd] = useState({ n: 0, type: 'view', id: CAMERA.defaultView, instant: true });
  const [view, setView] = useState(CAMERA.defaultView);
  const viewRef = useRef(CAMERA.defaultView);
  const [model, setModel] = useState(null);       // { paint, names } once the GLB has loaded
  const [fs, setFs] = useState(false);
  const [canFs, setCanFs] = useState(false);

  const go = useCallback((id) => { viewRef.current = id; setView(id); setCmd((c) => ({ n: c.n + 1, type: 'view', id })); }, []);
  const zoom = useCallback((factor) => setCmd((c) => ({ n: c.n + 1, type: 'zoom', factor })), []);
  const reset = useCallback(() => go(CAMERA.defaultView), [go]);
  const onInteract = useCallback(() => setView(null), []);
  const onLoaded = useCallback((m) => {
    setModel(m);
    if (!m.paint) console.warn(`[nsx-3d] No material named ${PAINT_MATERIALS.join(' / ')} in the model; paint colours cannot change. Materials found:`, m.names);
  }, []);

  const toggleFs = useCallback(() => {
    const el = wrap.current?.closest('.nsx') || wrap.current;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else el?.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    setCanFs(!!document.fullscreenEnabled);
    const onFs = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => { document.removeEventListener('fullscreenchange', onFs); if (document.fullscreenElement) document.exitFullscreen?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const i = VIEWS.findIndex((v) => v.id === viewRef.current);
      if (e.key === 'ArrowRight') go(VIEWS[(i + 1) % VIEWS.length].id);
      else if (e.key === 'ArrowLeft') go(VIEWS[(i - 1 + VIEWS.length) % VIEWS.length].id);
      else if (e.key === '+' || e.key === '=') zoom(0.85);
      else if (e.key === '-' || e.key === '_') zoom(1 / 0.85);
      else if (e.key === '0') reset();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, zoom, reset]);

  const initial = useMemo(() => {
    const f = fitFor(window.innerWidth / Math.max(1, window.innerHeight));
    return { fov: f.fov, position: [0, 3, f.radius] };
  }, []);

  return (
    <div className="nsx3d" ref={wrap}>
      <div className="nsx3d-canvas" role="img" aria-label={`Interactive 3D 2017 Acura NSX in ${colourName}. Drag to rotate, scroll or pinch to zoom.`}>
        <Canvas
          frameloop="demand" dpr={[1, 1.75]} camera={{ fov: initial.fov, near: 0.1, far: 80, position: initial.position }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onFatal('context-lost'); });
          }}
        >
          <Studio />
          <Suspense fallback={null}>
            <Car colourId={colourId} reduced={reduced} onLoaded={onLoaded} />
            <ContactShadows position={[0, 0.002, 0]} opacity={0.8} scale={11} blur={2.6} far={2.5} resolution={512} frames={1} color="#000000" />
          </Suspense>
          <OrbitControls makeDefault enablePan={false} enableDamping dampingFactor={0.08} rotateSpeed={0.6} zoomSpeed={0.7}
            minPolarAngle={rad(CAMERA.minPolar)} maxPolarAngle={rad(CAMERA.maxPolar)} target={CAMERA.target} />
          <Rig cmd={cmd} reduced={reduced} onInteract={onInteract} />
        </Canvas>
      </div>

      <LoadingOverlay ready={!!model} />

      {model && (
        <>
          <p className="nsx3d-hint" aria-hidden="true">Drag to rotate · scroll or pinch to zoom</p>
          <div className="nsx3d-tools" role="group" aria-label="3D view controls">
            <button type="button" onClick={() => zoom(0.8)} aria-label="Zoom in"><Icon d={ICONS.plus} /></button>
            <button type="button" onClick={() => zoom(1.25)} aria-label="Zoom out"><Icon d={ICONS.minus} /></button>
            <button type="button" onClick={reset} aria-label="Reset view"><Icon d={ICONS.reset} /></button>
            {canFs && <button type="button" onClick={toggleFs} aria-label={fs ? 'Exit full screen' : 'Full screen'}><Icon d={fs ? ICONS.exit : ICONS.full} /></button>}
          </div>
          <div className="nsx-angles nsx3d-views" role="group" aria-label="Camera angle">
            {VIEWS.map((v) => (
              <button key={v.id} type="button" aria-pressed={view === v.id} aria-label={v.full} title={v.full} onClick={() => go(v.id)}>{v.label}</button>
            ))}
          </div>
          {!model.paint && (
            <p className="nsx3d-note" role="alert">
              Paint colours can’t be changed for this model.
              {process.env.NODE_ENV !== 'production' && ` Developer note: no material named ${PAINT_MATERIALS.join(' / ')} (found: ${model.names.join(', ') || 'none'}).`}
            </p>
          )}
        </>
      )}
    </div>
  );
}
