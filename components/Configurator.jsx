'use client';
import { useEffect, useState } from 'react';
import { start } from '@/lib/configurator';

// The photographic NSX viewer opens from the existing "View in 3D" actions (vanta:3d event).
import NsxConfigurator from './nsx/NsxConfigurator';

export default function Configurator() {
  const [build, setBuild] = useState(null);

  useEffect(() => {
    const open = (e) => setBuild(e.detail);
    window.addEventListener('vanta:3d', open);
    start();
    return () => window.removeEventListener('vanta:3d', open);
  }, []);

  const close = () => {
    setBuild(null);
    window.dispatchEvent(new Event('vanta:3d-close'));
  };

  return (
    <>
      <div id="app"><div id="dark" /><div id="light" /></div>
      {build && <NsxConfigurator onClose={close} />}
    </>
  );
}
