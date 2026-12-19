import type { CSSProperties } from 'react';
import type { SlideSpec, Theme } from '@/types';

interface SlidePreviewProps {
  spec: SlideSpec;
  theme: Theme;
  index?: number;
  compact?: boolean;
}

function VisualCard({ label }: { label?: string }) {
  return (
    <div className="visual-card" aria-label={label ?? 'Visual placeholder'}>
      <div className="visual-toolbar" />
      <div className="visual-orbit one" />
      <div className="visual-orbit two" />
      <div className="visual-lines">
        <span />
        <span />
      </div>
      <div className="visual-panel" />
      <p>{label ?? 'Visual placeholder'}</p>
    </div>
  );
}

function Motif({ theme }: { theme: Theme }) {
  if (theme.motif === 'orbs' || theme.motif === 'neon') {
    return (
      <>
        <i className="motif motif-orb-a" />
        <i className="motif motif-orb-b" />
      </>
    );
  }
  if (theme.motif === 'grid' || theme.motif === 'blueprint') {
    return <i className="motif motif-grid" />;
  }
  if (theme.motif === 'waves') {
    return (
      <>
        <i className="motif motif-wave-a" />
        <i className="motif motif-wave-b" />
      </>
    );
  }
  if (theme.motif === 'paper' || theme.motif === 'editorial') {
    return <i className="motif motif-spine" />;
  }
  return (
    <>
      <i className="motif motif-top" />
      <i className="motif motif-bottom" />
    </>
  );
}

function readableOnAccent(hex: string) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.58 ? '#172033' : '#FFFFFF';
}

export default function SlidePreview({
  spec,
  theme,
  index = 0,
  compact = false,
}: SlidePreviewProps) {
  const style = {
    '--slide-bg': theme.background,
    '--slide-surface': theme.surface,
    '--slide-surface-alt': theme.surfaceAlt,
    '--slide-ink': theme.ink,
    '--slide-muted': theme.muted,
    '--slide-accent': theme.accent,
    '--slide-accent-2': theme.accent2,
    '--slide-on-accent': readableOnAccent(theme.accent),
    '--slide-font': theme.font,
    '--slide-display-font': theme.displayFont,
  } as CSSProperties;

  const renderBody = () => {
    switch (spec.type) {
      case 'cover':
        return (
          <div className="slide-layout cover-layout">
            <div className="cover-copy">
              <span className="eyebrow">{spec.eyebrow}</span>
              <h1>{spec.title}</h1>
              <p>{spec.subtitle}</p>
              <strong>Ready to customize</strong>
            </div>
            <VisualCard label={spec.visualLabel} />
          </div>
        );
      case 'agenda':
        return (
          <div className="slide-layout stacked-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="agenda-grid">
              {spec.steps?.map((step, itemIndex) => (
                <article key={step.title}>
                  <b>{itemIndex + 1}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      case 'problem':
      case 'solution':
      case 'split':
        return (
          <div className="slide-layout split-layout">
            <div>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
              <p className="subtitle">{spec.subtitle}</p>
              <ul>
                {spec.bullets?.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
            <VisualCard label={spec.visualLabel} />
          </div>
        );
      case 'stats':
        return (
          <div className="slide-layout stacked-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="stats-grid">
              {spec.stats?.map((stat, statIndex) => (
                <article key={stat.label}>
                  <strong className={statIndex === 1 ? 'alt' : ''}>
                    {stat.value}
                  </strong>
                  <h3>{stat.label}</h3>
                  <p>{stat.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'process':
        return (
          <div className="slide-layout stacked-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="process-grid">
              {spec.steps?.map((step, itemIndex) => (
                <article key={step.title}>
                  <b>{itemIndex + 1}</b>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'timeline':
        return (
          <div className="slide-layout stacked-layout timeline-slide">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="timeline-track">
              {spec.steps?.map((step, itemIndex) => (
                <article
                  key={step.title}
                  className={itemIndex === 0 ? 'active' : ''}>
                  <i />
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'comparison':
        return (
          <div className="slide-layout stacked-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="comparison-grid">
              {spec.columns?.map((column) => (
                <article
                  key={column.title}
                  className={column.highlight ? 'highlight' : ''}>
                  <h3>{column.title}</h3>
                  <span />
                  <p>{column.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'matrix':
        return (
          <div className="slide-layout stacked-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="matrix-grid">
              {spec.columns?.map((column) => (
                <article
                  key={column.title}
                  className={column.highlight ? 'highlight' : ''}>
                  <h3>{column.title}</h3>
                  <span />
                  <p>{column.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="slide-layout stacked-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="team-grid">
              {spec.columns?.map((person) => (
                <article
                  key={person.title}
                  className={person.highlight ? 'highlight' : ''}>
                  <i />
                  <h3>{person.title}</h3>
                  <p>{person.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'quote':
        return (
          <div className="slide-layout quote-layout">
            <span className="eyebrow">{spec.eyebrow}</span>
            <blockquote>{spec.quote}</blockquote>
            <div>
              <span />
              <p>{spec.quoteBy}</p>
            </div>
          </div>
        );
      case 'closing':
        return (
          <div className="slide-layout closing-layout">
            <span className="eyebrow">{spec.eyebrow}</span>
            <h1>{spec.title}</h1>
            <p>{spec.subtitle}</p>
            <div>
              {spec.bullets?.map((bullet) => (
                <strong key={bullet}>{bullet}</strong>
              ))}
            </div>
            <span className="closing-cta">Make it yours</span>
          </div>
        );
      case 'poster': {
        const variant = spec.posterVariant ?? 'card';
        return (
          <div className={`slide-layout poster-layout poster-${variant}`}>
            <div className="poster-copy">
              <span className="eyebrow">{spec.eyebrow}</span>
              <h1>{spec.title}</h1>
              <p>{spec.subtitle}</p>
              <div>
                {spec.bullets?.slice(0, 2).map((bullet) => (
                  <strong key={bullet}>{bullet}</strong>
                ))}
              </div>
            </div>
            {variant !== 'centered' && (
              <aside className="poster-visual">
                <VisualCard label={spec.visualLabel} />
                {variant === 'mosaic' && (
                  <>
                    <i />
                    <i />
                  </>
                )}
              </aside>
            )}
          </div>
        );
      }
      case 'section': {
        const sectionNumber = (
          spec.eyebrow?.match(/\d+/)?.[0] ?? String(index + 1)
        ).padStart(2, '0');
        return (
          <div className="slide-layout section-layout">
            <strong>{sectionNumber}</strong>
            <div>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
              <p>{spec.subtitle}</p>
              <ul>
                {spec.bullets?.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      }
      case 'editorial':
        return (
          <div className="slide-layout editorial-layout">
            <article>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
              <p>{spec.subtitle}</p>
            </article>
            <aside>
              <VisualCard label={spec.visualLabel} />
            </aside>
            <footer>
              {spec.bullets?.slice(0, 3).map((bullet, bulletIndex) => (
                <p key={bullet}>
                  <b>{String(bulletIndex + 1).padStart(2, '0')}</b>
                  {bullet}
                </p>
              ))}
            </footer>
          </div>
        );
      case 'spotlight':
        return (
          <div className="slide-layout spotlight-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="spotlight-hero">
              <strong>{spec.stats?.[0]?.value}</strong>
              <span>{spec.stats?.[0]?.label}</span>
              <p>{spec.stats?.[0]?.detail}</p>
            </div>
            <div className="spotlight-support">
              {spec.stats?.slice(1).map((item) => (
                <article key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'dashboard':
        return (
          <div className="slide-layout dashboard-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="dashboard-kpis">
              {spec.stats?.slice(0, 3).map((item, itemIndex) => (
                <article key={item.label}>
                  <small>{item.label}</small>
                  <strong className={itemIndex === 1 ? 'alt' : ''}>
                    {item.value}
                  </strong>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
            <div className="dashboard-lower">
              <div className="dashboard-chart" aria-hidden="true">
                {[42, 58, 46, 70, 52, 78, 64, 88, 73, 96].map((height) => (
                  <span key={height} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="dashboard-panels">
                {spec.columns?.slice(0, 3).map((item) => (
                  <article
                    key={item.title}
                    className={item.highlight ? 'highlight' : ''}>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        );
      case 'funnel':
        return (
          <div className="slide-layout funnel-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div className="funnel-steps">
              {spec.steps?.map((item, itemIndex) => (
                <article
                  key={item.title}
                  style={{ width: `${100 - itemIndex * 8}%` }}>
                  <b>{itemIndex + 1}</b>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <span>{String(itemIndex + 1).padStart(2, '0')}</span>
                </article>
              ))}
            </div>
          </div>
        );
      case 'lanes':
        return (
          <div className="slide-layout lanes-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div>
              {spec.columns?.map((item, itemIndex) => (
                <article
                  key={item.title}
                  className={item.highlight ? 'highlight' : ''}>
                  <b>{String(itemIndex + 1).padStart(2, '0')}</b>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'kanban':
        return (
          <div className="slide-layout kanban-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div>
              {spec.steps?.map((item, itemIndex) => (
                <article key={item.title}>
                  <header>
                    <b>{itemIndex + 1}</b>
                    <h3>{item.title}</h3>
                  </header>
                  <p>{item.detail}</p>
                  <span />
                  <span />
                </article>
              ))}
            </div>
          </div>
        );
      case 'storyboard':
        return (
          <div className="slide-layout storyboard-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div>
              {spec.steps?.slice(0, 3).map((item, itemIndex) => (
                <article key={item.title}>
                  <div className="storyboard-frame">
                    <i />
                    <b>{itemIndex + 1}</b>
                    <span />
                    <span />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'gallery':
        return (
          <div className="slide-layout gallery-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div>
              {spec.columns?.slice(0, 4).map((item, itemIndex) => (
                <article
                  key={item.title}
                  className={`tile-${itemIndex + 1} ${item.highlight ? 'highlight' : ''}`}>
                  <div>
                    <i />
                    <span />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'radial':
        return (
          <div className="slide-layout radial-layout">
            <div className="radial-core">
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </div>
            <div className="radial-nodes">
              {spec.columns?.slice(0, 4).map((item) => (
                <article
                  key={item.title}
                  className={item.highlight ? 'highlight' : ''}>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'memo':
        return (
          <div className="slide-layout memo-layout">
            <header>
              <span>{spec.eyebrow}</span>
              <span>Open Slides briefing</span>
            </header>
            <h2>{spec.title}</h2>
            <p className="memo-subtitle">{spec.subtitle}</p>
            <div>
              {spec.bullets?.map((bullet, bulletIndex) => (
                <article key={bullet}>
                  <b>{String(bulletIndex + 1).padStart(2, '0')}</b>
                  <p>{bullet}</p>
                </article>
              ))}
            </div>
          </div>
        );
      case 'schedule':
        return (
          <div className="slide-layout schedule-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div>
              {spec.steps?.map((item, itemIndex) => (
                <article key={item.title}>
                  <b>{String(itemIndex + 1).padStart(2, '0')}</b>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      case 'checklist':
        return (
          <div className="slide-layout checklist-layout">
            <header>
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
            </header>
            <div>
              {spec.bullets?.map((bullet) => (
                <article key={bullet}>
                  <b>✓</b>
                  <p>{bullet}</p>
                </article>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`slide-preview ${compact ? 'compact' : ''}`}
      style={style}
      aria-label={`${spec.title} preview`}>
      <Motif theme={theme} />
      {renderBody()}
      <footer>
        <span />
        <small>Open Slides</small>
        <b>{String(index + 1).padStart(2, '0')}</b>
      </footer>
    </div>
  );
}
