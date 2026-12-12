// Professional fallback for the 3D tab. Never shows a car; offers the photographic viewer instead.
const COPY = {
  'no-model': {
    title: 'Interactive 3D view coming soon',
    text: 'The real-time 3D model of the 2017 Acura NSX is being prepared. In the meantime, explore the car in all five colours in the photographic viewer.',
  },
  'invalid': {
    title: 'The 3D model couldn’t be read',
    text: 'The 3D model file is not valid, so the interactive view is unavailable. The photographic viewer works as usual.',
  },
  'no-webgl': {
    title: '3D isn’t available on this device',
    text: 'Your browser or device doesn’t support the graphics features the interactive view needs. The photographic viewer shows the same car in all five colours.',
  },
  'context-lost': {
    title: 'The 3D view was interrupted',
    text: 'Your device stopped the 3D graphics, which can happen when memory is low. You can try again or use the photographic viewer.',
  },
  'error': {
    title: 'The 3D model couldn’t be loaded',
    text: 'Something went wrong while loading the 3D model. Check your connection and try again, or use the photographic viewer.',
  },
};

export default function ViewerFallback({ kind = 'error', onUsePhotos, onRetry, detail }) {
  const c = COPY[kind] || COPY.error;
  return (
    <div className="nsx-empty nsx3d-fallback" role="status" data-tone={kind === 'no-model' ? 'soon' : 'error'}>
      <div className="nsx-empty-icon" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9z" /><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
        </svg>
      </div>
      <span className="nsx-empty-eyebrow">2017 Acura NSX</span>
      <h3>{c.title}</h3>
      <p>{c.text}</p>
      <div className="nsx3d-actions">
        {onUsePhotos && <button type="button" className="nsx3d-btn nsx3d-btn-primary" onClick={onUsePhotos}>View photographs</button>}
        {onRetry && <button type="button" className="nsx3d-btn" onClick={onRetry}>Try again</button>}
      </div>
      {detail && process.env.NODE_ENV !== 'production' && <p className="nsx3d-dev">Developer note: {detail}</p>}
    </div>
  );
}
