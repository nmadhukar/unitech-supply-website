import { ImageResponse } from 'next/og';
import { MarkForImage } from '@/lib/brand-image';

export const dynamic = 'force-static';

// 512 x 512 PNG logo for schema.org Organization.logo and anywhere a raster logo is needed.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
        <MarkForImage size={440} />
      </div>
    ),
    { width: 512, height: 512 },
  );
}
