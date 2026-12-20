import { describe, expect, it } from 'vitest';

import { templates, verticalTemplates, wideTemplates } from '@/data/templates';
import { hasContentCustomization, personalizeTemplate } from '@/lib/customize';
import { decodeAdaptiveLayout } from '@/lib/layout';

describe('template catalog', () => {
  it('contains sixty-four semantically distinct wide and vertical template systems', () => {
    expect(templates).toHaveLength(64);
    expect(wideTemplates).toHaveLength(32);
    expect(verticalTemplates).toHaveLength(32);
    expect(new Set(templates.map((template) => template.id)).size).toBe(64);
    expect(wideTemplates.every((template) => template.format === 'wide')).toBe(
      true
    );
    expect(
      verticalTemplates.every((template) => template.format === 'vertical')
    ).toBe(true);
    expect(templates[0].id).toBe('spectrum-core');
    expect(templates[0].themeVariants).toHaveLength(16);
  });

  it('ships 2,048 editable slides with required presentation copy', () => {
    expect(
      templates.reduce((count, template) => count + template.slides.length, 0)
    ).toBe(2048);
    for (const template of templates) {
      expect(template.slides).toHaveLength(32);
      expect(template.theme.accent).toMatch(/^#?[0-9a-f]{6}$/i);
      for (const slide of template.slides) {
        expect(slide.title.trim()).not.toBe('');
        expect(slide.notes?.trim()).not.toBe('');
      }
    }
  });

  it('assigns 1,024 unique layout identities per format and every semantic type in each deck', () => {
    const semanticTypes = [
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
      'framework',
      'risk',
      'resources',
      'scorecard',
      'decision',
    ] as const;

    for (const catalog of [wideTemplates, verticalTemplates]) {
      const layoutIds = catalog.flatMap((template) =>
        template.slides.map((slide) => slide.layoutId)
      );
      expect(new Set(layoutIds).size).toBe(1024);
      expect(Math.min(...layoutIds.map((id) => id ?? 0))).toBe(0);
      expect(Math.max(...layoutIds.map((id) => id ?? 0))).toBe(1023);

      for (const template of catalog) {
        const decoded = template.slides.map((slide) =>
          decodeAdaptiveLayout(slide.layoutId)
        );
        for (let arrangement = 0; arrangement < 8; arrangement += 1) {
          expect(
            decoded.filter((layout) => layout.arrangementIndex === arrangement)
          ).toHaveLength(4);
        }
        for (const [dimension, size, expected] of [
          ['alignment', 4, 8],
          ['density', 4, 8],
          ['emphasis', 4, 8],
        ] as const) {
          for (let value = 0; value < size; value += 1) {
            expect(
              decoded.filter((layout) => layout[dimension] === value)
            ).toHaveLength(expected);
          }
        }
        expect(decoded.filter((layout) => layout.reversed)).toHaveLength(16);
      }
    }

    for (const template of templates) {
      const types = template.slides.map((slide) => slide.type);
      expect(new Set(types).size).toBe(32);
      expect([...types].sort()).toEqual([...semanticTypes].sort());
    }
  });
});

describe('personalizeTemplate', () => {
  const template = templates[0];

  it('returns the original object when no content customization is provided', () => {
    expect(hasContentCustomization({})).toBe(false);
    expect(personalizeTemplate(template, {})).toBe(template);
  });

  it('replaces brand, product, audience, and closing copy throughout slides', () => {
    const personalized = personalizeTemplate(template, {
      company: 'Acme Labs',
      product: 'Orbit CRM',
      audience: 'revenue leaders',
      callToAction: 'Book a pilot',
    });

    expect(personalized.content.company).toBe('Acme Labs');
    expect(personalized.content.product).toBe('Orbit CRM');
    expect(
      personalized.slides.some(
        (slide) =>
          slide.title.includes('Orbit CRM') ||
          slide.subtitle?.includes('Orbit CRM')
      )
    ).toBe(true);
    expect(JSON.stringify(personalized.slides)).toContain('revenue leaders');
    expect(JSON.stringify(personalized.slides)).toContain('Book a pilot');
    expect(JSON.stringify(personalized.slides)).not.toContain(
      template.content.company
    );
  });

  it('preserves slide structure while replacing nested copy', () => {
    const personalized = personalizeTemplate(template, {
      product: 'Northstar',
    });
    expect(personalized.slides).toHaveLength(template.slides.length);
    expect(personalized.slides.map((slide) => slide.type)).toEqual(
      template.slides.map((slide) => slide.type)
    );
  });
});
