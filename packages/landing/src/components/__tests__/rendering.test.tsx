import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import OpenSlidesApp from '@/components/OpenSlidesApp';
import SlidePreview from '@/components/SlidePreview';
import TemplateCard from '@/components/TemplateCard';
import TemplateDetail from '@/components/TemplateDetail';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import ThemeToggle, {
  DARK_THEME,
  LIGHT_THEME,
  THEME_STORAGE_KEY,
} from '@/components/molecules/ThemeToggle';
import { templates } from '@/data/templates';

describe('OpenSlidesApp static rendering', () => {
  it('renders the complete template library and marketing sections', () => {
    const html = renderToStaticMarkup(<OpenSlidesApp />);
    expect(html).toContain(
      'Presentation and social templates ready before your coffee is.'
    );
    expect(html).toContain('Pick a deck system, not a blank slide.');
    expect(html).toContain('From template to publication in three steps.');
    expect(html).toContain('Built for fast, practical reuse.');
    expect(html).toContain('Spectrum Core');
    expect(html).toContain('Mission Impact');
    expect((html.match(/Open template/g) ?? []).length).toBeGreaterThanOrEqual(
      templates.length
    );
    expect(html).toContain('2048');
  });
});

describe('SlidePreview rendering', () => {
  it('renders every slide type, motif, and visual treatment in the catalogue', () => {
    const html = renderToStaticMarkup(
      <>
        {templates.map((template) =>
          template.slides.map((slide, index) => (
            <SlidePreview
              key={`${template.id}-${index}`}
              spec={slide}
              theme={template.theme}
              format={template.format}
              index={index}
              compact={index % 2 === 0}
            />
          ))
        )}
      </>
    );

    for (const template of templates) {
      const title = template.slides[0].title.replace(/&/g, '&amp;');
      expect(html).toContain(title);
    }
    expect(html).toContain('adaptive-layout');
    expect(html).toContain('vertical-slide');
    expect(html).toContain('arrangement-statement');
    expect(html).toContain('Open Slides');
    expect((html.match(/slide-preview/g) ?? []).length).toBeGreaterThanOrEqual(
      2048
    );
  });

  it('renders legacy sparse slide types used as graceful fallbacks', () => {
    const template = templates[0];
    const types = [
      'cover',
      'agenda',
      'problem',
      'solution',
      'split',
      'stats',
      'process',
      'timeline',
      'comparison',
      'quote',
      'team',
      'matrix',
      'closing',
      'poster',
      'section',
      'editorial',
      'spotlight',
      'dashboard',
      'funnel',
      'lanes',
      'kanban',
      'storyboard',
      'gallery',
      'radial',
      'memo',
      'schedule',
      'checklist',
    ] as const;
    const html = renderToStaticMarkup(
      <>
        {types.map((type, index) => (
          <SlidePreview
            key={type}
            spec={{
              type,
              title: `${type} fallback`,
              eyebrow: 'Fallback',
              subtitle: 'Sparse fallback subtitle',
              bullets: ['First fallback point', 'Second fallback point'],
              stats: [
                { value: '1', label: 'one', detail: 'detail' },
                { value: '2', label: 'two' },
              ],
              steps: [
                { title: 'Start', detail: 'Start detail' },
                { title: 'Finish', detail: 'Finish detail' },
              ],
              columns: [
                { title: 'Current', detail: 'Current detail' },
                { title: 'Next', detail: 'Next detail', highlight: true },
              ],
              quote: 'Fallback quote',
              quoteBy: 'Fallback speaker',
              visualLabel: 'Fallback visual',
              posterVariant: 'centered',
            }}
            theme={template.theme}
            index={index}
          />
        ))}
      </>
    );
    expect(html).toContain('cover fallback');
    expect(html).toContain('checklist fallback');
    expect(html).toContain('Fallback quote');
  });

  it('renders dark and light accent contrast correctly', () => {
    const darkTemplate =
      templates.find((template) => template.theme.dark) ?? templates[0];
    const lightTemplate =
      templates.find((template) => !template.theme.dark) ?? templates[0];
    const html = renderToStaticMarkup(
      <>
        <SlidePreview
          spec={darkTemplate.slides[0]}
          theme={darkTemplate.theme}
        />
        <SlidePreview
          spec={lightTemplate.slides[0]}
          theme={lightTemplate.theme}
          compact
        />
      </>
    );
    expect(html).toContain('--slide-on-accent');
    expect(html).toContain('slide-preview compact');
  });
});

describe('template cards and detail panels', () => {
  it('renders favorite and non-favorite card states', () => {
    const template = templates[0];
    const html = renderToStaticMarkup(
      <>
        <TemplateCard
          template={template}
          favorite={false}
          onOpen={vi.fn()}
          onToggleFavorite={vi.fn()}
        />
        <TemplateCard
          template={template}
          favorite
          onOpen={vi.fn()}
          onToggleFavorite={vi.fn()}
        />
      </>
    );
    expect(html).toContain('Spectrum Core');
    expect(html).toContain('Save Spectrum Core to favorites');
    expect(html).toContain('Remove Spectrum Core from favorites');
    expect(html).toContain('32 slides');
  });

  it('renders the detail modal controls, thumbnails, and customization inputs', () => {
    const template = templates[0];
    const html = renderToStaticMarkup(
      <TemplateDetail
        template={template}
        favorite={false}
        onClose={vi.fn()}
        onToggleFavorite={vi.fn()}
        onDownload={vi.fn()}
      />
    );
    expect(html).toContain('Download PowerPoint');
    expect(html).toContain('Download + open Google Slides');
    expect(html).toContain('Visual identity');
    expect(html).toContain('Make it yours');
    expect(html).toContain('Brand / company');
    expect(html).toContain('Closing ask');
    expect(html).toContain('01 cover');
    expect(html).toContain('1 / 32');
    expect((html.match(/Show slide/g) ?? []).length).toBe(32);
  });

  it('renders the workshop template flavor including matrix prioritization', () => {
    const template = templates[3];
    const html = renderToStaticMarkup(
      <TemplateDetail
        template={template}
        favorite
        onClose={vi.fn()}
        onToggleFavorite={vi.fn()}
        onDownload={vi.fn()}
      />
    );
    expect(html).toContain(template.name);
    expect(html).toContain('matrix');
    expect(html).toContain('btn-warning');
  });
});

describe('shared molecules', () => {
  it('renders navbar, footer, and theme toggle', () => {
    const html = renderToStaticMarkup(
      <>
        <Navbar />
        <ThemeToggle className="custom-class" />
        <Footer />
      </>
    );
    expect(html).toContain('Open Slides');
    expect(html).toContain('Templates');
    expect(html).toContain('Workflow');
    expect(html).toContain('FAQ');
    expect(html).toContain('Toggle dark mode');
    expect(html).toContain('custom-class');
    expect(html).toContain('No account or upload required');
  });

  it('exposes theme constants', () => {
    expect(THEME_STORAGE_KEY).toBe('open-slides-theme');
    expect(LIGHT_THEME).toBe('open-slides-light');
    expect(DARK_THEME).toBe('open-slides-dark');
  });
});
