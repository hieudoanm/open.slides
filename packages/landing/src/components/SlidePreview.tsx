import type { CSSProperties } from 'react';
import type { SlideFormat, SlideSpec, Theme } from '@/types';
import { decodeAdaptiveLayout } from '@/lib/layout';

interface SlidePreviewProps {
  spec: SlideSpec;
  theme: Theme;
  format?: SlideFormat;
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

interface AdaptiveItem {
  title: string;
  detail?: string;
  highlight?: boolean;
}

function adaptiveItems(spec: SlideSpec): AdaptiveItem[] {
  if (spec.steps?.length) return spec.steps;
  if (spec.columns?.length) return spec.columns;
  return (spec.bullets ?? []).map((bullet) => ({ title: bullet }));
}

function AdaptiveHeader({ spec }: { spec: SlideSpec }) {
  return (
    <header className="adaptive-header">
      <span className="eyebrow">{spec.eyebrow}</span>
      <h2>{spec.title}</h2>
      {spec.subtitle ? <p>{spec.subtitle}</p> : null}
    </header>
  );
}

function AdaptiveCards({ items }: { items: AdaptiveItem[] }) {
  return (
    <div className="adaptive-cards">
      {items.slice(0, 4).map((item, itemIndex) => (
        <article
          key={`${item.title}-${itemIndex}`}
          className={item.highlight ? 'highlight' : ''}>
          <b>{itemIndex + 1}</b>
          <h3>{item.title}</h3>
          {item.detail ? <p>{item.detail}</p> : null}
        </article>
      ))}
    </div>
  );
}

function AdaptiveStats({
  spec,
  count = 3,
}: {
  spec: SlideSpec;
  count?: number;
}) {
  return (
    <div className="adaptive-stats">
      {spec.stats?.slice(0, count).map((stat) => (
        <article key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
          {stat.detail ? <p>{stat.detail}</p> : null}
        </article>
      ))}
    </div>
  );
}

function AdaptiveBars({ seed }: { seed: number }) {
  return (
    <div className="adaptive-bars" aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <span
          key={index}
          style={{ height: `${22 + ((seed + index * 17) % 64)}%` }}
        />
      ))}
    </div>
  );
}

function AdaptiveBullets({ spec }: { spec: SlideSpec }) {
  return (
    <ul className="adaptive-bullets">
      {spec.bullets?.slice(0, 3).map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
  );
}

function AdaptiveLayout({ spec, index }: { spec: SlideSpec; index: number }) {
  const layout = decodeAdaptiveLayout(spec.layoutId);
  const items = adaptiveItems(spec);
  const orderedItems = items;
  const classes = [
    'slide-layout',
    'adaptive-layout',
    `arrangement-${layout.arrangement}`,
    `align-${layout.alignment}`,
    `density-${layout.density}`,
    `emphasis-${layout.emphasis}`,
    layout.reversed ? 'sequence-reverse' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const metricLead = ['stats', 'spotlight', 'dashboard', 'scorecard'].includes(
    spec.type
  );
  const leadValue = metricLead
    ? (spec.stats?.[0]?.value ?? '01')
    : String(index + 1).padStart(2, '0');
  const leadDetail = metricLead
    ? (spec.stats?.[0]?.detail ?? spec.subtitle)
    : spec.subtitle;
  const statementCopy = ['quote', 'closing', 'poster'].includes(spec.type)
    ? (spec.quote ?? spec.subtitle)
    : spec.subtitle;

  const body = (() => {
    switch (layout.arrangement) {
      case 'split':
        return (
          <>
            <div className="adaptive-main">
              <AdaptiveHeader spec={spec} />
              <AdaptiveBullets spec={spec} />
            </div>
            <div className="adaptive-side">
              <VisualCard label={spec.visualLabel} />
              <AdaptiveStats spec={spec} />
            </div>
          </>
        );
      case 'header-grid':
        return (
          <>
            <AdaptiveHeader spec={spec} />
            <div className="adaptive-main">
              <AdaptiveCards items={orderedItems} />
            </div>
            <div className="adaptive-side">
              <VisualCard label={spec.visualLabel} />
            </div>
          </>
        );
      case 'spotlight-panels':
        return (
          <>
            <section className="adaptive-hero">
              <span className="eyebrow">{spec.eyebrow}</span>
              <strong>{leadValue}</strong>
              <h2>{spec.title}</h2>
              <p>{leadDetail}</p>
            </section>
            <div className="adaptive-side">
              <AdaptiveStats spec={spec} count={2} />
              <AdaptiveCards items={orderedItems.slice(0, 2)} />
            </div>
          </>
        );
      case 'flow':
        return (
          <>
            <AdaptiveHeader spec={spec} />
            <div className="adaptive-flow">
              {orderedItems.slice(0, 4).map((item, itemIndex) => (
                <article key={`${item.title}-${itemIndex}`}>
                  <b>{itemIndex + 1}</b>
                  <h3>{item.title}</h3>
                  {item.detail ? <p>{item.detail}</p> : null}
                </article>
              ))}
            </div>
            <aside className="flow-rail">
              <VisualCard label={spec.visualLabel} />
              <AdaptiveStats spec={spec} count={2} />
            </aside>
          </>
        );
      case 'dashboard':
        return (
          <>
            <AdaptiveHeader spec={spec} />
            <AdaptiveStats spec={spec} />
            <div className="adaptive-main chart-panel">
              <AdaptiveBars seed={layout.id} />
              <span>{spec.visualLabel ?? 'Decision dashboard'}</span>
            </div>
            <div className="adaptive-side">
              <AdaptiveCards items={orderedItems.slice(0, 2)} />
            </div>
          </>
        );
      case 'editorial':
        return (
          <>
            <figure className="adaptive-side editorial-figure">
              <VisualCard label={spec.visualLabel} />
            </figure>
            <article className="adaptive-main editorial-copy">
              <AdaptiveHeader spec={spec} />
              <AdaptiveBullets spec={spec} />
            </article>
            <aside className="editorial-note">
              <strong>{String(index + 1).padStart(2, '0')}</strong>
              <span>{spec.type}</span>
            </aside>
          </>
        );
      case 'board':
        return (
          <>
            <AdaptiveHeader spec={spec} />
            <div className="adaptive-board">
              {(spec.columns ?? orderedItems)
                .slice(0, 3)
                .map((column, columnIndex) => (
                  <section
                    key={`${column.title}-${columnIndex}`}
                    className={column.highlight ? 'highlight' : ''}>
                    <span>{columnIndex + 1}</span>
                    <h3>{column.title}</h3>
                    <p>{column.detail}</p>
                    <div className="board-fill" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    <small>
                      {orderedItems[columnIndex]?.title ??
                        spec.bullets?.[columnIndex]}
                    </small>
                  </section>
                ))}
            </div>
          </>
        );
      case 'statement':
        return (
          <>
            <div className="statement-core">
              <span className="eyebrow">{spec.eyebrow}</span>
              <h2>{spec.title}</h2>
              <p>{statementCopy}</p>
              {spec.quoteBy ? <small>{spec.quoteBy}</small> : null}
            </div>
            <AdaptiveStats spec={spec} />
          </>
        );
    }
  })();

  return <div className={classes}>{body}</div>;
}

export default function SlidePreview({
  spec,
  theme,
  format = 'wide',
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
    if (spec.layoutId !== undefined) {
      return <AdaptiveLayout spec={spec} index={index} />;
    }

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
              <strong>{String(index + 1).padStart(2, '0')}</strong>
              <span>{spec.type}</span>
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
      className={[
        'slide-preview',
        format === 'vertical' ? 'vertical-slide' : '',
        compact ? 'compact' : '',
      ]
        .filter(Boolean)
        .join(' ')}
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
