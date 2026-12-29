import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Nexzora Softwares — Beyond The Code';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

function loadBrandIconDataUri(): string | null {
  try {
    const iconPath = path.join(process.cwd(), 'src', 'app', 'icon.png');
    const bytes = fs.readFileSync(iconPath);
    return `data:image/png;base64,${bytes.toString('base64')}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const iconDataUri = loadBrandIconDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 84px',
          backgroundColor: '#080A12',
          backgroundImage:
            'radial-gradient(circle at 86% 82%, rgba(166, 2, 245, 0.55) 0%, rgba(1, 78, 252, 0.38) 32%, rgba(0, 212, 255, 0.14) 54%, rgba(8, 10, 18, 0) 76%), linear-gradient(135deg, #070910 0%, #0C1020 55%, #120B24 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            marginBottom: '26px',
          }}
        >
          {iconDataUri && (
            <img
              src={iconDataUri}
              alt="Nexzora"
              width={56}
              height={56}
              style={{
                borderRadius: '14px',
                objectFit: 'contain',
              }}
            />
          )}
          <div
            style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: '#7CE8FF',
            }}
          >
            CUSTOM SOFTWARE &amp; AI STUDIO
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '22px',
            fontSize: '82px',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.04,
          }}
        >
          <span style={{ color: '#FFFFFF' }}>NEXZORA</span>
          <span style={{ color: '#38BDF8' }}>Softwares</span>
        </div>

        <div
          style={{
            marginTop: '24px',
            fontSize: '30px',
            fontWeight: 400,
            lineHeight: 1.4,
            color: '#E2E8F0',
            maxWidth: '940px',
          }}
        >
          Websites, mobile apps, SaaS platforms &amp; AI automation built to scale.
        </div>

        <div
          style={{
            marginTop: '44px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '22px',
            fontWeight: 500,
            color: '#94A3B8',
          }}
        >
          <span>Beyond The Code</span>
          <span style={{ color: '#38BDF8' }}>•</span>
          <span>Engineered for Global Growth</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
