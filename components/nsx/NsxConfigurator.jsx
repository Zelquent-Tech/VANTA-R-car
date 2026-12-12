'use client';
import { useEffect, useRef, useState } from 'react';
import '../../app/nsx-configurator.css';
import NsxPhoto from './NsxPhoto';
import NsxEmptyState from './NsxEmptyState';
import Nsx3DViewer from '../nsx3d/Nsx3DViewer';
import { modelPresent } from '@/lib/nsx3d-config';
import {
  COLOURS, ANGLES, VEHICLE, photoFor, backgroundFor,
  colourAvailable, angleAvailable, exteriorCount,
} from '@/lib/nsx-config';

const firstAvailableColour = () => COLOURS.find((c) => colourAvailable(c.id)) || COLOURS[0];
const firstAvailableAngle = (colourId, prefer) =>
  (prefer && angleAvailable(colourId, prefer) ? prefer : ANGLES.find((a) => angleAvailable(colourId, a.id))?.id) || prefer;

export default function NsxConfigurator({ onClose }) {
  const [colourId, setColourId] = useState(() => firstAvailableColour().id);
  const [angleId, setAngleId] = useState(() => firstAvailableAngle(firstAvailableColour().id, 'front-three-quarter'));
  // Real-time 3D when a genuine model is installed; otherwise open on the photographs (the 3D tab still explains why it is unavailable).
  const [mode, setMode] = useState(() => (modelPresent() ? '3d' : 'photos'));
  const is3d = mode === '3d';
  const root = useRef(null);
  const closeBtn = useRef(null);

  const colour = COLOURS.find((c) => c.id === colourId);
  const angle = ANGLES.find((a) => a.id === angleId);
  const photo = photoFor(colourId, angleId);
  const background = colour.composite ? backgroundFor(colourId) : null;
  const anyPhotos = COLOURS.some((c) => colourAvailable(c.id)) || !!photoFor('', 'interior');

  const pickColour = (id) => {
    setColourId(id);
    setAngleId((a) => firstAvailableAngle(id, a));
  };

  // Focus the Close button on open, restore focus on close, keep Tab inside the dialog.
  useEffect(() => {
    const opener = document.activeElement;
    closeBtn.current?.focus();
    return () => opener?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'Tab' && root.current) {
        const items = [...root.current.querySelectorAll('button:not([disabled])')];
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        return;
      }
      if (!is3d && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        const ok = ANGLES.filter((a) => angleAvailable(colourId, a.id));
        if (ok.length < 2) return;
        const i = ok.findIndex((a) => a.id === angleId);
        const next = ok[(i + (e.key === 'ArrowRight' ? 1 : -1) + ok.length) % ok.length];
        setAngleId(next.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, colourId, angleId, is3d]);

  const available = exteriorCount(colourId);
  return (
    <div className="nsx" ref={root} role="dialog" aria-modal="true" aria-label={`${VEHICLE.name} configurator`} data-tone={colour.id}>
      <div className="nsx-ambient" aria-hidden="true">
        {COLOURS.map((c) => <i key={c.id} data-tone={c.id} className={c.id === colourId ? 'on' : ''} />)}
      </div>

      <header className="nsx-top">
        <div className="nsx-brand">
          <span className="nsx-wordmark">VANTA R</span>
          <span className="nsx-divider" aria-hidden="true" />
          <span className="nsx-model">{VEHICLE.name}</span>
        </div>
        <div className="nsx-actions">
          <div className="nsx-mode" role="group" aria-label="Viewer">
            <button type="button" aria-pressed={is3d} onClick={() => setMode('3d')}>3D</button>
            <button type="button" aria-pressed={!is3d} onClick={() => setMode('photos')}>Photos</button>
          </div>
          <button ref={closeBtn} className="nsx-close" onClick={onClose}>
            Close
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
          </button>
        </div>
      </header>

      <main className="nsx-stage">
        {is3d ? (
          <Nsx3DViewer colourId={colourId} colourName={colour.name} onUsePhotos={() => setMode('photos')} />
        ) : (
        <div className="nsx-frame" data-photo={photo ? '' : undefined}>
          {background && <img className="nsx-bg" src={background.src} alt="" />}
          {photo ? (
            <NsxPhoto
              src={photo.src}
              alt={angle.id === 'interior' ? `${VEHICLE.name} interior` : `${VEHICLE.name} in ${colour.name}, ${angle.full.toLowerCase()} view`}
              preload
            />
          ) : (
            <NsxEmptyState
              eyebrow={VEHICLE.name}
              title="Vehicle photography coming soon"
              text={
                !anyPhotos
                  ? 'Our studio photography of the NSX in all five factory colours is being prepared for this showroom.'
                  : angle.shared
                    ? 'The cabin of the NSX will appear here shortly.'
                    : `The ${angle.full.toLowerCase()} view in ${colour.name} is being prepared. Explore another view or colour in the meantime.`
              }
            />
          )}
        </div>
        )}
      </main>

      <footer className="nsx-dock">
        {!is3d && <div className="nsx-angles" role="group" aria-label="Viewing angle">
          {ANGLES.map((a) => {
            const ok = angleAvailable(colourId, a.id);
            return (
              <button key={a.id} aria-pressed={a.id === angleId} aria-label={a.full + (ok ? '' : ' (photograph not available)')}
                disabled={!ok} title={ok ? a.full : `${a.full}: photograph not available yet`} onClick={() => setAngleId(a.id)}>
                <span className="nsx-short" aria-hidden="true">{a.label}</span>
                <span className="nsx-long" aria-hidden="true">{a.full}</span>
              </button>
            );
          })}
        </div>}

        <div className="nsx-bottom">
          <div className="nsx-info">
            <h2>{VEHICLE.name}</h2>
            <dl>
              {VEHICLE.specs.map((s) => (
                <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
              ))}
            </dl>
          </div>

          <div className="nsx-paint" role="group" aria-label="Paint colour">
            <span className="nsx-eyebrow">Paint</span>
            <div className="nsx-swatches">
              {COLOURS.map((c) => {
                const ok = is3d || colourAvailable(c.id); // 3D paint needs no photographs
                return (
                  <button key={c.id} className="nsx-swatch" aria-pressed={c.id === colourId}
                    aria-label={c.name + (ok ? '' : ' (photographs not available)')}
                    disabled={!ok} data-off={ok ? undefined : ''}
                    title={ok ? c.name : `${c.name}: photography coming soon`}
                    onClick={() => pickColour(c.id)}>
                    <span style={{ background: c.swatch }} />
                  </button>
                );
              })}
            </div>
            <p className="nsx-colour-name" aria-live="polite">
              {colour.name}
              {!is3d && available === 0 && <em>Photography coming soon</em>}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
