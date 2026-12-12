'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import NsxEmptyState from './NsxEmptyState';

// Shows one photograph at a time inside a fixed 16:9 frame (no layout shift). While the next
// photograph loads, the previous one stays visible and the new one fades in over it.
export default function NsxPhoto({ src, alt, preload = false }) {
  const [layers, setLayers] = useState(() => [{ src, ready: false, failed: false }]);

  useEffect(() => {
    setLayers((l) => {
      if (l[l.length - 1].src === src) return l;
      const keep = l.filter((x) => x.ready && !x.failed).slice(-1);
      return [...keep, { src, ready: false, failed: false }];
    });
  }, [src]);

  const mark = (s, patch) => {
    setLayers((l) => l.map((x) => (x.src === s ? { ...x, ...patch } : x)));
    if (patch.ready) setTimeout(() => setLayers((l) => (l[l.length - 1].src === s ? l.slice(-1) : l)), 600);
  };

  const top = layers[layers.length - 1];
  return (
    <>
      {!top.ready && !top.failed && <div className="nsx-skeleton" aria-hidden="true" />}
      {layers.map((l, i) => (
        <Image
          key={l.src}
          src={l.src}
          alt={i === layers.length - 1 ? alt : ''}
          fill
          sizes="(max-width: 1100px) 100vw, 1400px"
          quality={90}
          preload={preload && i === 0}
          className={'nsx-photo' + (l.ready ? ' in' : '')}
          onLoad={() => mark(l.src, { ready: true })}
          onError={() => mark(l.src, { failed: true })}
        />
      ))}
      {top.failed && (
        <NsxEmptyState tone="error" title="Photograph unavailable" text="We couldn't load this photograph. Please try again, or choose another view." />
      )}
    </>
  );
}
