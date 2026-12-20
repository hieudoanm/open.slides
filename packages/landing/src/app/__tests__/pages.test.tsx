import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import ErrorPage from '../error';
import LoadingPage from '../loading';
import NotFoundPage from '../not-found';
import HomePage, { metadata } from '../page';
import sitemap, { dynamic as sitemapDynamic } from '../sitemap';

vi.mock('next/font/google', () => ({
  Inter: () => ({ className: 'inter-test' }),
}));

import RootLayout, { metadata as rootMetadata } from '../layout';

describe('app routes and metadata', () => {
  it('renders the home page and exposes canonical metadata', () => {
    const html = renderToStaticMarkup(<HomePage />);
    expect(html).toContain(
      'Presentation and social templates ready before your coffee is.'
    );
    expect(metadata.description).toContain('ready-to-use wide presentation');
    expect(metadata.description).toContain('vertical social');
    expect(metadata.alternates?.canonical).toBe('/');
  });

  it('renders the root layout with navigation, children, footer, and theme initialization', () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <main>route child</main>
      </RootLayout>
    );
    expect(html).toContain('<html');
    expect(html).toContain('inter-test');
    expect(html).toContain('open-slides-theme');
    expect(html).toContain('Open Slides');
    expect(html).toContain('route child');
    expect(html).toContain('No account or upload required');
    expect(html).toContain('application/ld+json');
    expect(rootMetadata.metadataBase?.toString()).toBe(
      'https://hieudoanm.github.io/open.slides/'
    );
    expect(JSON.stringify(rootMetadata.icons)).toContain('favicon.svg');
    expect(JSON.stringify(rootMetadata.icons)).toContain('favicon.ico');
    expect(JSON.stringify(rootMetadata.openGraph?.images)).toContain('og.png');
  });

  it('renders loading, not-found, and error states', () => {
    expect(renderToStaticMarkup(<LoadingPage />)).toContain('loading-spinner');

    const notFound = renderToStaticMarkup(<NotFoundPage />);
    expect(notFound).toContain('404');
    expect(notFound).toContain('Slide not found');
    expect(notFound).toContain('Back to templates');

    const error = renderToStaticMarkup(
      <ErrorPage error={new Error('preview failed')} reset={vi.fn()} />
    );
    expect(error).toContain('Something went wrong');
    expect(error).toContain('preview failed');
    expect(error).toContain('Try again');
  });

  it('emits a static sitemap for the public route', () => {
    expect(sitemapDynamic).toBe('force-static');
    expect(sitemap()).toEqual([
      {
        url: 'https://hieudoanm.github.io/open.slides/',
        changeFrequency: 'weekly',
        priority: 1,
      },
    ]);
  });
});
