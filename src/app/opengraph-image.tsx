import { ImageResponse } from 'next/og';

export const alt =
  'Flash Benefícios: benefícios, despesas e pessoas em uma única plataforma.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FFFFFF',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '64px',
              height: '64px',
              borderRadius: '20px',
              background: '#FF2E7E',
              color: '#FFFFFF',
              fontSize: '38px',
              fontWeight: 800,
            }}
          >
            f
          </div>
          <div style={{ display: 'flex', fontSize: '38px', fontWeight: 800, color: '#0F172A' }}>
            flash
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              fontWeight: 700,
              letterSpacing: '2px',
              color: '#FF2E7E',
              textTransform: 'uppercase',
            }}
          >
            Benefícios, despesas e pessoas
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '62px',
              lineHeight: 1.08,
              fontWeight: 800,
              color: '#0F172A',
              maxWidth: '920px',
            }}
          >
            Uma plataforma. Um cartão Visa. Zero burocracia para o RH.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #E2E8F0',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#475569',
          }}
        >
          <div style={{ display: 'flex' }}>+30 mil empresas · +1,5 milhão de colaboradores</div>
          <div style={{ display: 'flex', fontWeight: 700, color: '#0F172A' }}>flashapp.com.br</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
