import { describe, expect, it } from 'vitest';

import { templates } from '@/data/templates';
import { hasContentCustomization, personalizeTemplate } from '@/lib/customize';

describe('template catalog', () => {
  it('contains 16 complete template systems', () => {
    expect(templates).toHaveLength(16);
    expect(new Set(templates.map((template) => template.id)).size).toBe(16);
  });

  it('ships 176 editable slides with required presentation copy', () => {
    expect(
      templates.reduce((count, template) => count + template.slides.length, 0)
    ).toBe(176);
    for (const template of templates) {
      expect(template.slides.length).toBeGreaterThanOrEqual(10);
      expect(template.theme.accent).toMatch(/^#?[0-9a-f]{6}$/i);
      for (const slide of template.slides) {
        expect(slide.title.trim()).not.toBe('');
        expect(slide.notes?.trim()).not.toBe('');
      }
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
