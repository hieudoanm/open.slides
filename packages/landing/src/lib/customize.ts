import type { SlideSpec, SlideTemplate, TemplateCustomization } from '@/types';

function replacementPairs(
  template: SlideTemplate,
  customization?: TemplateCustomization
) {
  if (!customization) return [];
  return [
    [template.content.company, customization.company?.trim()],
    [template.content.product, customization.product?.trim()],
    [template.content.audience, customization.audience?.trim()],
    [template.content.callToAction, customization.callToAction?.trim()],
  ].filter((pair): pair is [string, string] =>
    Boolean(pair[0] && pair[1] && pair[0] !== pair[1])
  );
}

function replaceCopy(value: string | undefined, pairs: [string, string][]) {
  if (!value) return value;
  return pairs.reduce(
    (copy, [find, replacement]) => copy.split(find).join(replacement),
    value
  );
}

function customizeSlide(spec: SlideSpec, pairs: [string, string][]): SlideSpec {
  return {
    ...spec,
    eyebrow: replaceCopy(spec.eyebrow, pairs),
    title: replaceCopy(spec.title, pairs) ?? spec.title,
    subtitle: replaceCopy(spec.subtitle, pairs),
    quote: replaceCopy(spec.quote, pairs),
    quoteBy: replaceCopy(spec.quoteBy, pairs),
    notes: replaceCopy(spec.notes, pairs),
    visualLabel: replaceCopy(spec.visualLabel, pairs),
    bullets: spec.bullets?.map((item) => replaceCopy(item, pairs) ?? item),
    stats: spec.stats?.map((item) => ({
      ...item,
      value: replaceCopy(item.value, pairs) ?? item.value,
      label: replaceCopy(item.label, pairs) ?? item.label,
      detail: replaceCopy(item.detail, pairs),
    })),
    steps: spec.steps?.map((item) => ({
      title: replaceCopy(item.title, pairs) ?? item.title,
      detail: replaceCopy(item.detail, pairs) ?? item.detail,
    })),
    columns: spec.columns?.map((item) => ({
      ...item,
      title: replaceCopy(item.title, pairs) ?? item.title,
      detail: replaceCopy(item.detail, pairs) ?? item.detail,
    })),
  };
}

export function hasContentCustomization(customization?: TemplateCustomization) {
  return Boolean(
    customization?.company?.trim() ||
    customization?.product?.trim() ||
    customization?.audience?.trim() ||
    customization?.callToAction?.trim()
  );
}

export function personalizeTemplate(
  template: SlideTemplate,
  customization?: TemplateCustomization
): SlideTemplate {
  const pairs = replacementPairs(template, customization);
  if (pairs.length === 0) return template;
  return {
    ...template,
    content: {
      ...template.content,
      company: customization?.company?.trim() || template.content.company,
      product: customization?.product?.trim() || template.content.product,
      audience: customization?.audience?.trim() || template.content.audience,
      callToAction:
        customization?.callToAction?.trim() || template.content.callToAction,
    },
    slides: template.slides.map((spec) => customizeSlide(spec, pairs)),
  };
}
