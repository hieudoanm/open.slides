import { beforeEach, describe, expect, it, vi } from 'vitest';
import { templates } from '@/data/templates';
import type { SlideTemplate } from '@/types';
import { downloadTemplate, resolveTheme } from '@/lib/pptx';

const pptxHarness = vi.hoisted(() => ({
  instances: [] as Array<{
    layout?: string;
    author?: string;
    company?: string;
    subject?: string;
    title?: string;
    theme?: { headFontFace?: string; bodyFontFace?: string };
    slides: Array<{
      background?: unknown;
      addText: ReturnType<typeof vi.fn>;
      addShape: ReturnType<typeof vi.fn>;
      addNotes: ReturnType<typeof vi.fn>;
    }>;
    writeFile: ReturnType<typeof vi.fn>;
  }>,
}));

vi.mock('pptxgenjs', () => ({
  default: class MockPptxGenJS {
    ShapeType = {
      ellipse: 'ellipse',
      line: 'line',
      arc: 'arc',
      rect: 'rect',
      roundRect: 'roundRect',
    };

    layout?: string;
    author?: string;
    company?: string;
    subject?: string;
    title?: string;
    theme?: { headFontFace?: string; bodyFontFace?: string };
    slides: Array<{
      background?: unknown;
      addText: ReturnType<typeof vi.fn>;
      addShape: ReturnType<typeof vi.fn>;
      addNotes: ReturnType<typeof vi.fn>;
    }> = [];

    writeFile = vi.fn().mockResolvedValue(undefined);
    defineLayout = vi.fn();

    constructor() {
      pptxHarness.instances.push(this);
    }

    addSlide() {
      const slide = {
        addText: vi.fn(),
        addShape: vi.fn(),
        addNotes: vi.fn(),
      };
      this.slides.push(slide);
      return slide;
    }
  },
}));

beforeEach(() => {
  pptxHarness.instances.length = 0;
});

describe('resolveTheme', () => {
  it('uses the template identity when no customization is supplied', () => {
    const template = templates[0];
    expect(resolveTheme(template)).toEqual(template.theme);
  });

  it('applies accent and typography overrides', () => {
    const theme = resolveTheme(templates[0], {
      accent: '#123456',
      font: 'Georgia, serif',
    });
    expect(theme.accent).toBe('#123456');
    expect(theme.font).toBe('Georgia, serif');
    expect(theme.displayFont).toBe('Georgia, serif');
  });

  it('allows display typography to differ from body typography', () => {
    const theme = resolveTheme(templates[0], {
      font: 'Arial, sans-serif',
      displayFont: 'Georgia, serif',
    });
    expect(theme.font).toBe('Arial, sans-serif');
    expect(theme.displayFont).toBe('Georgia, serif');
  });

  it('selects a named visual theme variant before applying overrides', () => {
    const template = templates[0];
    const variant = template.themeVariants?.find(
      (item) => item.id === 'noir-keynote'
    );
    expect(variant).toBeTruthy();
    const theme = resolveTheme(template, {
      themeId: 'noir-keynote',
      accent: '#123456',
    });
    expect(theme.background).toBe(variant?.theme.background);
    expect(theme.displayFont).toBe(variant?.theme.displayFont);
    expect(theme.accent).toBe('#123456');
  });
});

describe('downloadTemplate', () => {
  it('renders and writes every slide in the complete catalogue', async () => {
    for (const template of templates) {
      await downloadTemplate(template);
    }

    expect(pptxHarness.instances).toHaveLength(templates.length);
    const totalSlides = templates.reduce(
      (count, template) => count + template.slides.length,
      0
    );
    expect(pptxHarness.instances.flatMap((pptx) => pptx.slides)).toHaveLength(
      totalSlides
    );

    for (const [index, pptx] of pptxHarness.instances.entries()) {
      const template = templates[index];
      expect(pptx.layout).toBe(
        template.format === 'vertical'
          ? 'LAYOUT_VERTICAL_SOCIAL'
          : 'LAYOUT_WIDE'
      );
      expect(pptx.author).toBe('Open Slides');
      expect(pptx.company).toBe('Open Slides');
      expect(pptx.subject).toBe(template.description);
      expect(pptx.title).toBe(`${template.name} presentation template`);
      expect(pptx.theme?.headFontFace).toBeTruthy();
      expect(pptx.theme?.bodyFontFace).toBeTruthy();
      expect(pptx.slides).toHaveLength(template.slides.length);
      expect(pptx.writeFile).toHaveBeenCalledWith({
        fileName: `${template.id}-open-slides.pptx`,
        compression: true,
      });
      for (const slide of pptx.slides) {
        expect(slide.background).toEqual({
          color: template.theme.background.replace('#', '').toUpperCase(),
        });
        expect(slide.addText).toHaveBeenCalled();
        expect(slide.addShape).toHaveBeenCalled();
        expect(slide.addNotes).toHaveBeenCalled();
      }
    }
  });

  it('renders personalized copy and customized theme values', async () => {
    const template = templates[0];
    await downloadTemplate(template, {
      accent: '#ff2d55',
      font: 'Aptos, sans-serif',
      company: 'Coverage Co',
      product: 'Coverage Deck',
    });

    const pptx = pptxHarness.instances[0];
    const textValues = pptx.slides.flatMap((slide) =>
      slide.addText.mock.calls.map((call) => String(call[0]))
    );
    expect(textValues).toContain('COVERAGE CO');
    expect(textValues).toContain('Coverage Deck');
    expect(pptx.theme?.headFontFace).toBe('Aptos');
    expect(pptx.writeFile).toHaveBeenCalledOnce();
  });

  it('covers sparse optional slide content and default motif rendering', async () => {
    const base = templates[0];
    const sparse: SlideTemplate = {
      ...base,
      id: 'sparse-test',
      theme: { ...base.theme, motif: 'mono', dark: false, accent: '#f8d74a' },
      slides: [
        {
          type: 'cover',
          title:
            'A very long sparse cover title that crosses the forty-eight character typography threshold',
        },
        { type: 'agenda', title: 'Sparse agenda' },
        { type: 'problem', title: 'Sparse problem' },
        { type: 'stats', title: 'Sparse stats' },
        { type: 'process', title: 'Sparse process' },
        { type: 'timeline', title: 'Sparse timeline' },
        { type: 'comparison', title: 'Sparse comparison' },
        { type: 'matrix', title: 'Sparse matrix' },
        { type: 'team', title: 'Sparse team' },
        { type: 'quote', title: 'Fallback quote title' },
        {
          type: 'closing',
          title:
            'A very long sparse closing title that crosses the fifty-eight character typography threshold',
        },
        { type: 'poster', title: 'Sparse poster' },
        { type: 'section', title: 'Sparse section' },
        { type: 'editorial', title: 'Sparse editorial' },
        { type: 'spotlight', title: 'Sparse spotlight' },
        { type: 'dashboard', title: 'Sparse dashboard' },
        { type: 'funnel', title: 'Sparse funnel' },
        { type: 'lanes', title: 'Sparse lanes' },
        { type: 'kanban', title: 'Sparse kanban' },
        { type: 'storyboard', title: 'Sparse storyboard' },
        { type: 'gallery', title: 'Sparse gallery' },
        { type: 'radial', title: 'Sparse radial' },
        { type: 'memo', title: 'Sparse memo' },
        { type: 'schedule', title: 'Sparse schedule' },
        { type: 'checklist', title: 'Sparse checklist' },
      ],
    };

    await downloadTemplate(sparse);
    const pptx = pptxHarness.instances[0];
    expect(pptx.slides).toHaveLength(25);
    const quoteTexts = pptx.slides[9].addText.mock.calls.map((call) => call[0]);
    expect(quoteTexts).toContain('Fallback quote title');
    for (const slide of pptx.slides) {
      expect(slide.addNotes).not.toHaveBeenCalled();
    }
  });

  it('renders the legacy type-specific renderers with fully populated content', async () => {
    const base = templates[0];
    const legacyTypes = [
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
    const posterVariants = [
      'card',
      'centered',
      'cinematic',
      'split',
      'banner',
      'mosaic',
      'stacked',
    ] as const;
    const rich: SlideTemplate = {
      ...base,
      id: 'rich-legacy-test',
      slides: [
        ...legacyTypes.map((type) => ({
          type,
          eyebrow: 'Rich fallback',
          title: `Rich ${type} fallback`,
          subtitle: 'A fully populated fallback subtitle',
          bullets: [
            'First fully populated point',
            'Second fully populated point',
            'Third fully populated point',
            'Fourth fully populated point',
          ],
          stats: [
            { value: '42%', label: 'signal', detail: 'Signal detail' },
            { value: '3×', label: 'leverage', detail: 'Leverage detail' },
            { value: '12d', label: 'latency', detail: 'Latency detail' },
          ],
          steps: [
            { title: 'Frame', detail: 'Frame detail' },
            { title: 'Focus', detail: 'Focus detail' },
            { title: 'Build', detail: 'Build detail' },
            { title: 'Commit', detail: 'Commit detail' },
          ],
          columns: [
            { title: 'Current', detail: 'Current detail' },
            {
              title: 'Working system',
              detail: 'System detail',
              highlight: true,
            },
            { title: 'Impact', detail: 'Impact detail' },
            { title: 'Later', detail: 'Later detail' },
          ],
          quote: 'A fully populated audience quote.',
          quoteBy: 'Audience stakeholder',
          notes: 'Speaker note',
          visualLabel: 'Rich visual',
        })),
        ...posterVariants.map((posterVariant) => ({
          type: 'poster' as const,
          posterVariant,
          eyebrow: 'Poster fallback',
          title: `Poster ${posterVariant}`,
          subtitle: 'Poster subtitle',
          bullets: ['Poster point one', 'Poster point two'],
          stats: [{ value: '7', label: 'variants', detail: 'Poster detail' }],
          steps: [{ title: 'Poster step', detail: 'Poster step detail' }],
          columns: [{ title: 'Poster column', detail: 'Poster column detail' }],
          notes: 'Poster note',
          visualLabel: 'Poster visual',
        })),
      ],
    };

    await downloadTemplate(rich);
    const pptx = pptxHarness.instances[0];
    expect(pptx.slides).toHaveLength(
      legacyTypes.length + posterVariants.length
    );
    for (const slide of pptx.slides) {
      expect(slide.addText).toHaveBeenCalled();
      expect(slide.addShape).toHaveBeenCalled();
      expect(slide.addNotes).toHaveBeenCalled();
    }
  });
});
