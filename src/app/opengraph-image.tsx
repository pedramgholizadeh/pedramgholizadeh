import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Pedram Gholizadeh — Creative Developer & Backend Architect';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#08090B',
          padding: '72px',
          color: '#EAE7DF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, letterSpacing: 4 }}>
          <span style={{ color: '#D4AF37' }}>PG.</span>
          <span style={{ opacity: 0.5 }}>THE WORKSPACE</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 88, letterSpacing: -5, lineHeight: 1 }}>PEDRAM</div>
          <div style={{ display: 'flex', fontSize: 88, letterSpacing: -5, lineHeight: 1 }}>
            GHOLIZADEH<span style={{ color: '#D4AF37' }}>.</span>
          </div>
          <div style={{ fontSize: 28, opacity: 0.6, marginTop: 16 }}>
            Creative Developer · Backend Architect · Technical Lead
          </div>
        </div>
        <div style={{ display: 'flex', width: '100%', height: 1, background: '#D4AF37', opacity: 0.5 }} />
      </div>
    ),
    size,
  );
}
