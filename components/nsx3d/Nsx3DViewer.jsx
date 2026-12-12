'use client';
// Entry point of the 3D tab. Deliberately free of three.js imports: the heavy scene is a separate
// chunk (NsxScene) that is downloaded only when this tab is opened AND a genuine model is installed.
import { Component, useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import '../../app/nsx3d.css';
import ViewerFallback from './ViewerFallback';
import { MODEL, MODEL_STATUS } from '@/lib/nsx3d-config';

const NsxScene = dynamic(() => import('./NsxScene'), {
  ssr: false,
  loading: () => <div className="nsx3d-load" role="status"><span>Preparing the 3D viewer</span></div>,
});

class Boundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.warn('[nsx-3d] viewer failed:', error?.message || error); }
  render() {
    return this.state.error ? this.props.fallback(this.state.error) : this.props.children;
  }
}

function webglOk() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

export default function Nsx3DViewer({ colourId, colourName, onUsePhotos }) {
  const [gl, setGl] = useState('checking'); // checking | yes | no
  const [fatal, setFatal] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => { setGl(webglOk() ? 'yes' : 'no'); }, []);
  const retry = useCallback(() => { setFatal(null); setAttempt((n) => n + 1); }, []);

  if (!MODEL_STATUS.present) {
    return <div className="nsx3d"><ViewerFallback kind={MODEL_STATUS.reason === 'invalid' ? 'invalid' : 'no-model'} onUsePhotos={onUsePhotos}
      detail={MODEL_STATUS.reason === 'invalid' ? MODEL_STATUS.detail : `add ${MODEL.folder}/${MODEL.filename} (see docs/NSX-3D-MODEL.md)`} /></div>;
  }
  if (gl === 'checking') return <div className="nsx3d" />;
  if (gl === 'no') return <div className="nsx3d"><ViewerFallback kind="no-webgl" onUsePhotos={onUsePhotos} /></div>;
  if (fatal) return <div className="nsx3d"><ViewerFallback kind={fatal} onUsePhotos={onUsePhotos} onRetry={retry} /></div>;

  return (
    <Boundary key={attempt} fallback={(e) => (
      <div className="nsx3d"><ViewerFallback kind="error" onUsePhotos={onUsePhotos} onRetry={retry} detail={e?.message} /></div>
    )}>
      <NsxScene colourId={colourId} colourName={colourName} onUsePhotos={onUsePhotos} onFatal={setFatal} />
    </Boundary>
  );
}
