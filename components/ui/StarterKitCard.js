/**
 * StarterKitCard — delivers the lead magnet on the thank-you pages.
 * Every form and the lead popup land on a thank-you page, so every lead
 * gets the guide straight away. GA4 enhanced measurement records the PDF
 * download as a file_download event.
 */
export const STARTER_KIT_URL = '/resources/ojiva-business-messaging-starter-kit-2026.pdf';

export default function StarterKitCard() {
  return (
    <div style={{
      display: 'flex', gap: '1rem', alignItems: 'center', textAlign: 'left',
      margin: '0 0 2rem', padding: '1.1rem 1.2rem',
      background: 'linear-gradient(120deg, rgba(11,111,222,0.22), rgba(60,199,168,0.18))',
      border: '1px solid rgba(96,165,250,0.35)', borderRadius: '16px',
    }}>
      <div aria-hidden="true" style={{
        flexShrink: 0, width: '52px', height: '64px', borderRadius: '8px',
        background: 'linear-gradient(160deg, #0752b8, #3cc7a8)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '6px',
        color: '#fff', fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.06em',
        boxShadow: '0 6px 16px rgba(0,0,0,0.35)',
      }}>PDF</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: '0 0 0.2rem', color: '#5eead4', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em' }}>YOUR FREE GUIDE</p>
        <p style={{ margin: '0 0 0.6rem', color: '#fff', fontWeight: 700, lineHeight: 1.35 }}>
          India Business Messaging Starter Kit 2026
        </p>
        <a href={STARTER_KIT_URL} download target="_blank" rel="noopener"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            padding: '0.5rem 0.95rem', borderRadius: '10px',
            background: '#ffffff', color: '#0752b8', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none',
          }}>
          Download the PDF <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
  );
}
