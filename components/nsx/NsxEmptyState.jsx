// Designed placeholder shown when a photograph is not available (or fails to load).
export default function NsxEmptyState({ eyebrow, title, text, tone = 'soon' }) {
  return (
    <div className="nsx-empty" role="status" data-tone={tone}>
      <div className="nsx-empty-icon" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5a2 2 0 0 1 2-2h2l1.3-1.8a1 1 0 0 1 .8-.4h4.8a1 1 0 0 1 .8.4l1.3 1.8h2a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
          <circle cx="12" cy="12.8" r="3.6" />
        </svg>
      </div>
      {eyebrow && <span className="nsx-empty-eyebrow">{eyebrow}</span>}
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
