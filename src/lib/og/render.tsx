import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config';
import { loadOgFonts } from '@/lib/og/fonts';
import { OG_SIZE, type OgContent, type OgTheme } from '@/lib/og/types';

const gold = {
  base: '#C9A227',
  light: '#D4AF37',
  dark: '#A9840F',
  bright: '#E4C158',
};

const themes = {
  cream: {
    background: '#FAF9F6',
    text: '#0A0A0A',
    muted: '#6B6B65',
    highlight: '#A9840F',
    rule: '#E7E4DC',
    proof: '#0A0A0A',
  },
  dark: {
    background: '#0A0A0A',
    text: '#FAF9F6',
    muted: '#A39E93',
    highlight: '#D4AF37',
    rule: 'rgba(255,255,255,0.14)',
    proof: '#FAF9F6',
  },
} as const;

function fitText(value: string, max: number) {
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const sliced = text.slice(0, max - 1);
  const wordSafe = sliced.replace(/\s+\S*$/, '');
  return `${wordSafe || sliced.trimEnd()}…`;
}

function headlineSize(content: OgContent) {
  const length = `${content.headline} ${content.highlightedHeadline ?? ''}`.trim().length;
  let size = 76;
  if (length > 96) size = 44;
  else if (length > 72) size = 52;
  else if (length > 52) size = 60;
  else if (length > 34) size = 68;

  if (content.description) size -= 4;
  if (content.template === 'performance') size = Math.min(size, 52);
  if (content.template === 'article') size = Math.min(size, 62);
  return size;
}

function resolveTheme(content: OgContent): OgTheme {
  if (content.backgroundTheme) return content.backgroundTheme;
  return content.template === 'performance' ? 'dark' : 'cream';
}

function OgCard({ content }: { content: OgContent }) {
  const themeName = resolveTheme(content);
  const theme = themes[themeName];
  const size = headlineSize(content);
  const descriptionLimit = content.template === 'performance' ? 110 : 148;
  const description = content.description ? fitText(content.description, descriptionLimit) : '';
  const proof = content.proofLine ? fitText(content.proofLine, 88) : '';
  const eyebrow = fitText(content.eyebrow, 48).toUpperCase();
  const metrics = content.template === 'performance' ? (content.metrics ?? []).slice(0, 3) : [];
  const showMetrics = metrics.length > 0;

  return (
    <div
      style={{
        width: OG_SIZE.width,
        height: OG_SIZE.height,
        display: 'flex',
        background: theme.background,
        color: theme.text,
        fontFamily: 'Inter',
      }}
    >
      <div
        style={{
          width: 8,
          height: '100%',
          background: `linear-gradient(180deg, ${gold.bright} 0%, ${gold.base} 55%, ${gold.dark} 100%)`,
        }}
      />
      <div
        style={{
          width: OG_SIZE.width - 8,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            padding: '52px 68px 36px 60px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', fontFamily: 'Fraunces', fontSize: 36, fontWeight: 600 }}>
              <span>{siteConfig.shortName}</span>
              <span style={{ color: theme.highlight }}>.</span>
            </div>
            <div
              style={{
                display: 'flex',
                fontFamily: 'IBM Plex Mono',
                fontSize: 15,
                letterSpacing: 2.4,
                color: theme.muted,
                textTransform: 'uppercase',
              }}
            >
              {siteConfig.tagline}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', marginTop: 32 }}>
            <div
              style={{
                width: 42,
                height: 2,
                background: `linear-gradient(90deg, ${gold.base}, ${gold.bright})`,
                marginRight: 16,
              }}
            />
            <div
              style={{
                display: 'flex',
                fontFamily: 'IBM Plex Mono',
                fontSize: 16,
                fontWeight: 500,
                letterSpacing: 3.2,
                color: theme.highlight,
              }}
            >
              {eyebrow}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              marginTop: 22,
              width: 980,
            }}
          >
            <div
              style={{
                display: 'flex',
                width: 980,
                fontFamily: 'Fraunces',
                fontSize: size,
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: -1.2,
              }}
            >
              {content.headline}
            </div>
            {content.highlightedHeadline ? (
              <div
                style={{
                  display: 'flex',
                  width: 980,
                  marginTop: 4,
                  fontFamily: 'Fraunces',
                  fontStyle: 'italic',
                  fontSize: size,
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: -1.2,
                  color: theme.highlight,
                }}
              >
                {content.highlightedHeadline}
              </div>
            ) : null}
          </div>

          {description ? (
            <div
              style={{
                display: 'flex',
                marginTop: 18,
                maxWidth: 860,
                fontFamily: 'Inter',
                fontSize: 24,
                fontWeight: 400,
                lineHeight: 1.35,
                color: theme.muted,
              }}
            >
              {description}
            </div>
          ) : null}

          {showMetrics ? (
            <div style={{ display: 'flex', marginTop: 36 }}>
              {metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: index === metrics.length - 1 ? 300 : 320,
                    borderTop: `2px solid ${gold.base}`,
                    paddingTop: 16,
                    marginRight: index === metrics.length - 1 ? 0 : 28,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      fontFamily: 'IBM Plex Mono',
                      fontSize: 48,
                      fontWeight: 500,
                      color: theme.highlight,
                      letterSpacing: -1,
                    }}
                  >
                    {metric.value}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      marginTop: 8,
                      fontFamily: 'IBM Plex Mono',
                      fontSize: 15,
                      letterSpacing: 1.6,
                      textTransform: 'uppercase',
                      color: theme.muted,
                    }}
                  >
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div style={{ display: 'flex', flexGrow: 1 }} />

          {proof ? (
            <div
              style={{
                display: 'flex',
                borderTop: `1px solid ${theme.rule}`,
                paddingTop: 18,
                marginTop: 28,
                fontFamily: 'IBM Plex Mono',
                fontSize: 18,
                letterSpacing: 0.4,
                color: theme.proof,
              }}
            >
              {proof}
            </div>
          ) : null}
        </div>
        <div
          style={{
            height: 6,
            background: `linear-gradient(90deg, ${gold.bright} 0%, ${gold.base} 55%, ${gold.dark} 100%)`,
          }}
        />
      </div>
    </div>
  );
}

export async function createOgImage(content: OgContent) {
  const fonts = await loadOgFonts();
  const response = new ImageResponse(<OgCard content={content} />, {
    ...OG_SIZE,
    fonts,
  });

  response.headers.set(
    'Cache-Control',
    'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
  );
  response.headers.set('X-Robots-Tag', 'noindex');

  return response;
}
