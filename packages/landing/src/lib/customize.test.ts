import { describe, expect, it } from 'vitest';

import { templates } from '@/data/templates';
import { hasContentCustomization, personalizeTemplate } from '@/lib/customize';

describe('template catalog', () => {
  it('contains one consolidated core system and ten specialized layout systems', () => {
    expect(templates).toHaveLength(11);
    expect(new Set(templates.map((template) => template.id)).size).toBe(11);
    expect(templates[0].id).toBe('spectrum-core');
    expect(templates[0].themeVariants).toHaveLength(16);
  });

  it('ships 121 editable slides with required presentation copy', () => {
    expect(
      templates.reduce((count, template) => count + template.slides.length, 0)
    ).toBe(121);
    for (const template of templates) {
      expect(template.slides.length).toBeGreaterThanOrEqual(10);
      expect(template.theme.accent).toMatch(/^#?[0-9a-f]{6}$/i);
      for (const slide of template.slides) {
        expect(slide.title.trim()).not.toBe('');
        expect(slide.notes?.trim()).not.toBe('');
      }
    }
  });

  it('keeps every template structurally distinct and covers the new layout types', () => {
    const sequences = templates.map((template) =>
      template.slides.map((slide) => slide.type).join('|')
    );
    expect(new Set(sequences).size).toBe(templates.length);

    const specializedTypes = new Set(
      templates
        .slice(1)
        .flatMap((template) => template.slides.map((slide) => slide.type))
    );
    const structuralTypes = [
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
    for (const type of structuralTypes) {
      expect(specializedTypes.has(type)).toBe(true);
    }

    const posterVariants = templates
      .slice(1)
      .flatMap((template) => template.slides)
      .filter((slide) => slide.type === 'poster')
      .map((slide) => slide.posterVariant ?? 'card');
    expect(posterVariants).toHaveLength(7);
    expect(new Set(posterVariants).size).toBe(7);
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
