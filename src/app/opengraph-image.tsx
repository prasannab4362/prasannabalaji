import { ImageResponse } from 'next/og';

export const alt = 'Prasanna B — AI/ML Engineer & STEM Educator';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'radial-gradient(circle at 85% 10%, #1f3fb8 0%, #0a1428 38%, #04060c 70%)',
          color: '#f4f6fb',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, letterSpacing: 4, color: '#9aa3b8' }}>
          <span>PRASANNAB.IN</span>
          <span>COIMBATORE · INDIA</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 150, fontWeight: 800, letterSpacing: -8, lineHeight: 0.9 }}>
            PRASANNA B<span style={{ color: '#2f5bff' }}>.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 44, color: '#7894ff' }}>
            AI / ML Engineer &amp; STEM Educator
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 22, color: '#9aa3b8' }}>
          {['RAG Assistants', 'AI Video Editing', 'AI Image Editing', 'Agentic AI', 'Sunday Robotics Classes'].map((t) => (
            <span key={t} style={{ border: '1px solid rgba(244,246,251,0.2)', borderRadius: 999, padding: '8px 20px' }}>{t}</span>
          ))}
        </div>
      </div>
    ),
    size
  );
}
