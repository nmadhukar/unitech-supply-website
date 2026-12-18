import { ImageResponse } from 'next/og';
import { MarkForImage } from '@/lib/brand-image';

export const alt = 'Unitech Supply: cold chain packaging, sterile vial sets, pharmacy supplies and collection kits';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  const lines = ['Cold chain packaging', 'Sterile vial sets', 'Pharmacy supplies', 'Collection kits'];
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
          background: 'linear-gradient(150deg, #0a1440 0%, #101f63 55%, #152985 100%)',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ display: 'flex', background: '#fff', borderRadius: 20, padding: 10 }}>
            <MarkForImage size={76} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 44, fontWeight: 800, fontStyle: 'italic', letterSpacing: -1 }}>Unitech Supply</div>
            <div style={{ fontSize: 22, color: '#b2e4bd' }}>Reliable Supply. Better Health.</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 980 }}>
            Cold chain, sterile packaging and pharmacy supplies you can count on.
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {lines.map((l) => (
              <div key={l} style={{ display: 'flex', fontSize: 22, padding: '10px 20px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.3)', color: '#e2e8fa' }}>
                {l}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#c6d1f4' }}>
          <div>Bedford, Massachusetts</div>
          <div>800-662-0130 · sales@unitechsupply.com</div>
        </div>
      </div>
    ),
    size,
  );
}
