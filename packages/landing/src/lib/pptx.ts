import type PptxGenJS from 'pptxgenjs';
import type {
  ComparisonItem,
  SlideSpec,
  SlideTemplate,
  Step,
  TemplateCustomization,
  Theme,
} from '@/types';
import { personalizeTemplate } from './customize';
import { decodeAdaptiveLayout, type AdaptiveLayoutConfig } from './layout';

const SLIDE_W = 13.333;
const SLIDE_H = 7.5;
const VERTICAL_SLIDE_W = 7.5;
const VERTICAL_SLIDE_H = 13.333333333333334;

const clean = (color: string) => color.replace('#', '').toUpperCase();
const fontFace = (font: string) => font.split(',')[0].trim();

function readableOnAccent(hex: string) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.58 ? '172033' : 'FFFFFF';
}

export function resolveTheme(
  template: SlideTemplate,
  customization?: TemplateCustomization
): Theme {
  const selectedVariant = template.themeVariants?.find(
    (variant) => variant.id === customization?.themeId
  );
  const baseTheme = selectedVariant?.theme ?? template.theme;
  return {
    ...baseTheme,
    accent: customization?.accent ?? baseTheme.accent,
    font: customization?.font ?? baseTheme.font,
    displayFont:
      customization?.displayFont ??
      customization?.font ??
      baseTheme.displayFont,
  };
}

function addMotif(pptx: PptxGenJS, slide: PptxGenJS.Slide, theme: Theme) {
  const accent = clean(theme.accent);
  const accent2 = clean(theme.accent2);
  const surface = clean(theme.surfaceAlt);
  const common = {
    line: { transparency: 100 },
    fill: { color: accent, transparency: 82 },
  };

  if (theme.motif === 'orbs' || theme.motif === 'neon') {
    slide.addShape(pptx.ShapeType.ellipse, {
      ...common,
      x: 10.8,
      y: -0.75,
      w: 3.2,
      h: 3.2,
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      ...common,
      fill: { color: accent2, transparency: 86 },
      x: -0.9,
      y: 5.7,
      w: 2.6,
      h: 2.6,
    });
  } else if (theme.motif === 'grid' || theme.motif === 'blueprint') {
    for (let i = 0; i < 6; i += 1) {
      slide.addShape(pptx.ShapeType.line, {
        x: 9.1 + i * 0.48,
        y: 0.35,
        w: 0,
        h: 1.9,
        line: { color: surface, transparency: theme.dark ? 30 : 10, width: 1 },
      });
      slide.addShape(pptx.ShapeType.line, {
        x: 9.1,
        y: 0.35 + i * 0.38,
        w: 2.4,
        h: 0,
        line: { color: surface, transparency: theme.dark ? 30 : 10, width: 1 },
      });
    }
  } else if (theme.motif === 'waves') {
    slide.addShape(pptx.ShapeType.arc, {
      x: 9.9,
      y: 0.1,
      w: 3,
      h: 2.2,
      line: { color: accent, transparency: 55, width: 2.2 },
      fill: { color: accent, transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.arc, {
      x: 10.2,
      y: 0.34,
      w: 2.4,
      h: 1.8,
      line: { color: accent2, transparency: 55, width: 2 },
      fill: { color: accent2, transparency: 100 },
    });
  } else if (theme.motif === 'paper' || theme.motif === 'editorial') {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 0.16,
      h: SLIDE_H,
      fill: { color: accent },
      line: { transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.line, {
      x: 0.65,
      y: 6.9,
      w: 11.95,
      h: 0,
      line: { color: surface, width: 1 },
    });
  } else {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: SLIDE_W,
      h: 0.12,
      fill: { color: accent },
      line: { transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 7.38,
      w: SLIDE_W,
      h: 0.12,
      fill: { color: accent2 },
      line: { transparency: 100 },
    });
  }
}

function baseText(theme: Theme) {
  return {
    color: clean(theme.ink),
    fontFace: fontFace(theme.font),
    margin: 0,
    fit: 'shrink' as const,
  };
}

function displayText(theme: Theme) {
  return {
    ...baseText(theme),
    fontFace: fontFace(theme.displayFont),
  };
}

function addHeader(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  y = 0.58
) {
  if (spec.eyebrow) {
    slide.addText(spec.eyebrow.toUpperCase(), {
      ...baseText(theme),
      x: 0.72,
      y,
      w: 5.8,
      h: 0.24,
      fontSize: 8.5,
      bold: true,
      charSpacing: 1.8,
      color: clean(theme.accent),
    });
  }
  slide.addText(spec.title, {
    ...displayText(theme),
    x: 0.72,
    y: y + 0.34,
    w: 11.8,
    h: 0.82,
    fontSize: spec.title.length > 62 ? 23 : 28,
    bold: true,
    breakLine: false,
  });
}

function addFooter(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  template: SlideTemplate,
  theme: Theme,
  index: number
) {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.72,
    y: 7.12,
    w: 0.11,
    h: 0.11,
    fill: { color: clean(theme.accent) },
    line: { transparency: 100 },
  });
  slide.addText(`${template.name}  ·  Open Slides`, {
    ...baseText(theme),
    x: 0.9,
    y: 7.04,
    w: 3.4,
    h: 0.22,
    fontSize: 7.5,
    color: clean(theme.muted),
  });
  slide.addText(String(index + 1).padStart(2, '0'), {
    ...baseText(theme),
    x: 12.35,
    y: 7.02,
    w: 0.34,
    h: 0.24,
    fontSize: 8,
    bold: true,
    color: clean(theme.muted),
    align: 'right',
  });
}

function addBullets(
  slide: PptxGenJS.Slide,
  bullets: string[],
  theme: Theme,
  x: number,
  y: number,
  w: number,
  fontSize = 13
) {
  bullets.forEach((bullet, index) => {
    slide.addShape('ellipse', {
      x,
      y: y + index * 0.68 + 0.09,
      w: 0.12,
      h: 0.12,
      fill: { color: clean(theme.accent) },
      line: { transparency: 100 },
    });
    slide.addText(bullet, {
      ...baseText(theme),
      x: x + 0.28,
      y: y + index * 0.68,
      w: w - 0.28,
      h: 0.52,
      fontSize,
      color: clean(theme.ink),
      valign: 'top',
      breakLine: false,
    });
  });
}

function addVisualCard(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  theme: Theme,
  label = 'Visual placeholder',
  x = 8.15,
  y = 1.48,
  w = 4.35,
  h = 4.95
) {
  const orbitOne = Math.min(w * 0.28, h * 0.24);
  const orbitTwo = Math.min(w * 0.36, h * 0.31);
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: Math.min(0.12, h * 0.025),
    fill: { color: clean(theme.surface) },
    line: { color: clean(theme.surfaceAlt), width: 1.2 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: x + w * 0.064,
    y: y + h * 0.069,
    w: w * 0.87,
    h: h * 0.045,
    fill: { color: clean(theme.accent), transparency: 30 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + w * 0.08,
    y: y + h * 0.19,
    w: orbitOne,
    h: orbitOne,
    fill: { color: clean(theme.accent), transparency: 12 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + w * 0.26,
    y: y + h * 0.3,
    w: orbitTwo,
    h: orbitTwo,
    fill: { color: clean(theme.accent2), transparency: 18 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + w * 0.52,
    y: y + h * 0.21,
    w: w * 0.37,
    h: h * 0.11,
    fill: { color: clean(theme.surfaceAlt) },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + w * 0.52,
    y: y + h * 0.36,
    w: w * 0.29,
    h: h * 0.085,
    fill: { color: clean(theme.surfaceAlt), transparency: 25 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + w * 0.083,
    y: y + h * 0.64,
    w: w * 0.834,
    h: h * 0.17,
    fill: { color: clean(theme.surfaceAlt), transparency: 18 },
    line: { transparency: 100 },
  });
  slide.addText(label, {
    ...baseText(theme),
    x: x + w * 0.08,
    y: y + h * 0.875,
    w: w * 0.84,
    h: h * 0.06,
    align: 'center',
    fontSize: Math.max(6.5, Math.min(8, h * 1.55)),
    bold: true,
    color: clean(theme.muted),
    charSpacing: 1.4,
  });
}

function addStepCard(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  step: Step,
  index: number,
  theme: Theme,
  x: number,
  y: number,
  w: number,
  h: number
) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: clean(theme.surface) },
    line: { color: clean(theme.surfaceAlt), width: 1 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + 0.22,
    y: y + 0.22,
    w: 0.45,
    h: 0.45,
    fill: { color: clean(index === 0 ? theme.accent : theme.surfaceAlt) },
    line: { transparency: 100 },
  });
  slide.addText(String(index + 1), {
    ...baseText(theme),
    x: x + 0.22,
    y: y + 0.28,
    w: 0.45,
    h: 0.22,
    align: 'center',
    fontSize: 9,
    bold: true,
    color: index === 0 ? readableOnAccent(theme.accent) : clean(theme.ink),
  });
  slide.addText(step.title, {
    ...displayText(theme),
    x: x + 0.82,
    y: y + 0.2,
    w: w - 1,
    h: 0.34,
    fontSize: 13,
    bold: true,
  });
  slide.addText(step.detail, {
    ...baseText(theme),
    x: x + 0.82,
    y: y + 0.62,
    w: w - 1,
    h: h - 0.82,
    fontSize: 9.5,
    color: clean(theme.muted),
    breakLine: false,
  });
}

function addComparisonCard(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  item: ComparisonItem,
  theme: Theme,
  x: number,
  y: number,
  w: number,
  h: number
) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.1,
    fill: {
      color: clean(item.highlight ? theme.accent : theme.surface),
      transparency: item.highlight && theme.dark ? 8 : 0,
    },
    line: {
      color: clean(item.highlight ? theme.accent : theme.surfaceAlt),
      width: 1,
    },
  });
  const copyColor = item.highlight
    ? readableOnAccent(theme.accent)
    : clean(theme.ink);
  const mutedColor = item.highlight
    ? readableOnAccent(theme.accent)
    : clean(theme.muted);
  slide.addText(item.title, {
    ...displayText(theme),
    x: x + 0.3,
    y: y + 0.28,
    w: w - 0.6,
    h: 0.38,
    fontSize: 16,
    bold: true,
    color: copyColor,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: x + 0.3,
    y: y + 0.82,
    w: 0.56,
    h: 0.07,
    fill: { color: clean(item.highlight ? theme.accent2 : theme.accent) },
    line: { transparency: 100 },
  });
  slide.addText(item.detail, {
    ...baseText(theme),
    x: x + 0.3,
    y: y + 1.1,
    w: w - 0.6,
    h: h - 1.34,
    fontSize: 11,
    color: mutedColor,
    breakLine: false,
  });
}

function posterPillWidth(text: string) {
  return Math.min(3.65, Math.max(2.1, 0.85 + text.length * 0.064));
}

function addPosterPills(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  x: number,
  y: number,
  mode: 'left' | 'center' | 'stack' = 'left',
  availableWidth = 11.8
) {
  const items = spec.bullets?.slice(0, 2) ?? [];
  const widths = items.map(posterPillWidth);
  const gap = 0.28;
  let cursor = x;
  if (mode === 'center') {
    const total = widths.reduce((sum, width) => sum + width, 0) + gap;
    cursor = x + Math.max(0, (availableWidth - total) / 2);
  }
  items.forEach((item, i) => {
    const width = mode === 'stack' ? availableWidth : widths[i];
    const itemX = mode === 'stack' ? x : cursor;
    const itemY = y + (mode === 'stack' ? i * 0.66 : 0);
    slide.addShape('roundRect', {
      x: itemX,
      y: itemY,
      w: width,
      h: 0.5,
      rectRadius: 0.08,
      fill: { color: clean(theme.surface) },
      line: { color: clean(theme.surfaceAlt), width: 1 },
    });
    slide.addText(item, {
      ...baseText(theme),
      x: itemX + 0.14,
      y: itemY + 0.16,
      w: width - 0.28,
      h: 0.2,
      fontSize: 8.2,
      bold: true,
      align: 'center',
    });
    cursor += width + gap;
  });
}

function addPosterEyebrow(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  x: number,
  y: number,
  w: number,
  center = false
) {
  slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
    ...baseText(theme),
    x,
    y,
    w,
    h: 0.28,
    align: center ? 'center' : 'left',
    fontSize: 8.7,
    bold: true,
    charSpacing: 1.8,
    color: clean(theme.accent),
  });
}

function renderPosterSlide(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme
) {
  const variant = spec.posterVariant ?? 'card';

  if (variant === 'centered') {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 10.9,
      y: -1.2,
      w: 2.8,
      h: 2.8,
      fill: { color: clean(theme.accent), transparency: 86 },
      line: { transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: -1.0,
      y: 5.75,
      w: 2.7,
      h: 2.7,
      fill: { color: clean(theme.accent2), transparency: 86 },
      line: { transparency: 100 },
    });
    addPosterEyebrow(slide, spec, theme, 3.7, 0.82, 5.95, true);
    slide.addText(spec.title, {
      ...displayText(theme),
      x: 1.25,
      y: 1.48,
      w: 10.85,
      h: 2.35,
      align: 'center',
      fontSize: spec.title.length > 50 ? 31 : 36,
      bold: true,
      breakLine: false,
    });
    slide.addText(spec.subtitle ?? '', {
      ...baseText(theme),
      x: 2.15,
      y: 4.08,
      w: 9.05,
      h: 0.72,
      align: 'center',
      fontSize: 13.5,
      color: clean(theme.muted),
      breakLine: false,
    });
    addPosterPills(slide, spec, theme, 0.78, 5.45, 'center', 11.78);
    return;
  }

  if (variant === 'cinematic') {
    slide.addShape(pptx.ShapeType.rect, {
      x: 6.4,
      y: 0,
      w: 6.933,
      h: SLIDE_H,
      fill: { color: clean(theme.accent) },
      line: { transparency: 100 },
    });
    addVisualCard(pptx, slide, theme, spec.visualLabel, 6.72, 0.55, 6.0, 6.38);
    addPosterEyebrow(slide, spec, theme, 0.78, 0.95, 4.9);
    slide.addText(spec.title, {
      ...displayText(theme),
      x: 0.75,
      y: 1.52,
      w: 5.25,
      h: 2.35,
      fontSize: spec.title.length > 48 ? 29 : 34,
      bold: true,
      breakLine: false,
    });
    slide.addText(spec.subtitle ?? '', {
      ...baseText(theme),
      x: 0.78,
      y: 4.22,
      w: 5.0,
      h: 0.86,
      fontSize: 12.7,
      color: clean(theme.muted),
      breakLine: false,
    });
    addPosterPills(slide, spec, theme, 0.78, 5.55);
    return;
  }

  if (variant === 'split') {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 3.05,
      h: SLIDE_H,
      fill: { color: clean(theme.accent) },
      line: { transparency: 100 },
    });
    addVisualCard(pptx, slide, theme, spec.visualLabel, 0.25, 0.48, 2.55, 6.55);
    addPosterEyebrow(slide, spec, theme, 3.45, 1.02, 4.9);
    slide.addText(spec.title, {
      ...displayText(theme),
      x: 3.42,
      y: 1.55,
      w: 8.75,
      h: 2.0,
      fontSize: spec.title.length > 50 ? 29 : 34,
      bold: true,
      breakLine: false,
    });
    slide.addText(spec.subtitle ?? '', {
      ...baseText(theme),
      x: 3.45,
      y: 3.9,
      w: 7.7,
      h: 0.82,
      fontSize: 13,
      color: clean(theme.muted),
      breakLine: false,
    });
    addPosterPills(slide, spec, theme, 3.45, 5.28);
    return;
  }

  if (variant === 'banner') {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: SLIDE_W,
      h: 2.7,
      fill: { color: clean(theme.accent) },
      line: { transparency: 100 },
    });
    addVisualCard(
      pptx,
      slide,
      theme,
      spec.visualLabel,
      0.35,
      0.25,
      12.63,
      2.18
    );
    addPosterEyebrow(slide, spec, theme, 0.8, 3.05, 4.9);
    slide.addText(spec.title, {
      ...displayText(theme),
      x: 0.78,
      y: 3.48,
      w: 7.35,
      h: 1.48,
      fontSize: spec.title.length > 45 ? 28 : 32,
      bold: true,
      breakLine: false,
    });
    slide.addText(spec.subtitle ?? '', {
      ...baseText(theme),
      x: 8.45,
      y: 3.62,
      w: 3.95,
      h: 1.0,
      fontSize: 12.5,
      color: clean(theme.muted),
      breakLine: false,
    });
    addPosterPills(slide, spec, theme, 0.8, 5.35);
    return;
  }

  if (variant === 'mosaic') {
    addPosterEyebrow(slide, spec, theme, 0.78, 0.88, 4.7);
    slide.addText(spec.title, {
      ...displayText(theme),
      x: 0.75,
      y: 1.3,
      w: 5.0,
      h: 2.55,
      fontSize: 29,
      bold: true,
      breakLine: false,
    });
    slide.addText(spec.subtitle ?? '', {
      ...baseText(theme),
      x: 0.78,
      y: 4.08,
      w: 4.75,
      h: 0.92,
      fontSize: 12.2,
      color: clean(theme.muted),
      breakLine: false,
    });
    addPosterPills(slide, spec, theme, 0.78, 5.22, 'stack', 4.75);
    addVisualCard(pptx, slide, theme, spec.visualLabel, 5.95, 0.9, 3.05, 5.65);
    [
      [9.25, 0.9, 3.3, 2.55, theme.accent],
      [9.25, 3.72, 3.3, 2.83, theme.accent2],
    ].forEach(([x, y, w, h, color], i) => {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: x as number,
        y: y as number,
        w: w as number,
        h: h as number,
        rectRadius: 0.12,
        fill: { color: clean(theme.surface) },
        line: { color: clean(theme.surfaceAlt), width: 1 },
      });
      slide.addShape(pptx.ShapeType.ellipse, {
        x: (x as number) + 0.45,
        y: (y as number) + 0.42,
        w: 1.05,
        h: 1.05,
        fill: { color: clean(color as string), transparency: i ? 4 : 10 },
        line: { transparency: 100 },
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: (x as number) + 1.55,
        y: (y as number) + 0.55,
        w: 1.15,
        h: 0.24,
        fill: { color: clean(theme.surfaceAlt) },
        line: { transparency: 100 },
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: (x as number) + 0.45,
        y: (y as number) + (h as number) - 0.62,
        w: (w as number) - 0.9,
        h: 0.24,
        fill: { color: clean(theme.surfaceAlt), transparency: 20 },
        line: { transparency: 100 },
      });
    });
    return;
  }

  if (variant === 'stacked') {
    addPosterEyebrow(slide, spec, theme, 0.8, 0.75, 4.9);
    slide.addText(spec.title, {
      ...displayText(theme),
      x: 0.78,
      y: 1.15,
      w: 7.55,
      h: 1.65,
      fontSize: spec.title.length > 48 ? 28 : 32,
      bold: true,
      breakLine: false,
    });
    slide.addText(spec.subtitle ?? '', {
      ...baseText(theme),
      x: 8.65,
      y: 1.3,
      w: 3.85,
      h: 1.15,
      fontSize: 12.3,
      color: clean(theme.muted),
      breakLine: false,
    });
    addPosterPills(slide, spec, theme, 0.8, 3.02);
    addVisualCard(pptx, slide, theme, spec.visualLabel, 0.8, 3.72, 11.75, 2.75);
    return;
  }

  slide.addShape(pptx.ShapeType.rect, {
    x: 9.0,
    y: 0,
    w: 4.333,
    h: SLIDE_H,
    fill: { color: clean(theme.accent) },
    line: { transparency: 100 },
  });
  addPosterEyebrow(slide, spec, theme, 0.78, 0.72, 5.4);
  slide.addText(spec.title, {
    ...displayText(theme),
    x: 0.75,
    y: 1.3,
    w: 7.35,
    h: 2.55,
    fontSize: spec.title.length > 54 ? 30 : 38,
    bold: true,
    breakLine: false,
  });
  slide.addText(spec.subtitle ?? '', {
    ...baseText(theme),
    x: 0.78,
    y: 4.15,
    w: 7.0,
    h: 1.0,
    fontSize: 14.5,
    color: clean(theme.muted),
    breakLine: false,
  });
  addPosterPills(slide, spec, theme, 0.78, 5.58);
  addVisualCard(pptx, slide, theme, spec.visualLabel, 8.72, 0.92, 3.72, 5.6);
}

function adaptiveMetrics(config: AdaptiveLayoutConfig, scale = 1) {
  return {
    margin: [0.88, 0.74, 0.6, 0.48][config.density] * scale,
    gap: [0.3, 0.24, 0.18, 0.13][config.density] * scale,
    titleSize: [30, 27, 24, 21][config.density] * scale,
    copySize: [11.5, 10.4, 9.2, 8.2][config.density] * scale,
    detailSize: [9.2, 8.5, 7.7, 7][config.density] * scale,
  };
}

function adaptiveAlign(config: AdaptiveLayoutConfig) {
  return (
    config.alignment === 1
      ? 'center'
      : config.alignment === 2
        ? 'right'
        : 'left'
  ) as 'left' | 'center' | 'right';
}

function adaptivePanelColor(theme: Theme, emphasis: number, highlight = false) {
  if (highlight || emphasis === 1) return clean(theme.accent);
  if (emphasis === 2) return clean(theme.surfaceAlt);
  return clean(theme.surface);
}

function addAdaptiveHeader(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  config: AdaptiveLayoutConfig,
  x: number,
  y: number,
  w: number,
  scale = 1
) {
  const metrics = adaptiveMetrics(config, scale);
  const align = adaptiveAlign(config);
  if (spec.eyebrow) {
    slide.addText(spec.eyebrow.toUpperCase(), {
      ...baseText(theme),
      x,
      y,
      w,
      h: 0.22,
      align,
      fontSize: 7.8,
      bold: true,
      charSpacing: 1.7,
      color: clean(config.emphasis === 1 ? theme.accent2 : theme.accent),
    });
  }
  slide.addText(spec.title, {
    ...displayText(theme),
    x,
    y: y + 0.3,
    w,
    h: config.density > 1 ? 0.72 : 1.02,
    align,
    fontSize: metrics.titleSize,
    bold: true,
    breakLine: false,
  });
  if (spec.subtitle) {
    slide.addText(spec.subtitle, {
      ...baseText(theme),
      x,
      y: y + (config.density > 1 ? 1.03 : 1.34),
      w,
      h: 0.72,
      align,
      fontSize: metrics.copySize,
      color: clean(theme.muted),
      breakLine: false,
    });
  }
}

function addAdaptiveCard(
  slide: PptxGenJS.Slide,
  theme: Theme,
  config: AdaptiveLayoutConfig,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  detail = '',
  index = 0,
  highlight = false,
  scale = 1
) {
  const metrics = adaptiveMetrics(config, scale);
  const fillColor = adaptivePanelColor(theme, config.emphasis, highlight);
  const onPanel =
    highlight || config.emphasis === 1
      ? readableOnAccent(theme.accent)
      : clean(theme.ink);
  const mutedPanel =
    highlight || config.emphasis === 1
      ? readableOnAccent(theme.accent)
      : clean(theme.muted);
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.07,
    fill: { color: fillColor, transparency: config.emphasis === 3 ? 100 : 0 },
    line: {
      color: clean(
        config.emphasis === 2 || highlight ? theme.accent : theme.surfaceAlt
      ),
      width: highlight || config.emphasis !== 0 ? 1.4 : 0.8,
      dashType: config.emphasis === 3 ? ('dash' as const) : ('solid' as const),
    },
  });
  slide.addShape('ellipse', {
    x: x + 0.13,
    y: y + 0.12,
    w: 0.27,
    h: 0.27,
    fill: { color: clean(theme.accent) },
    line: { transparency: 100 },
  });
  slide.addText(String(index + 1), {
    ...baseText(theme),
    x: x + 0.13,
    y: y + 0.18,
    w: 0.27,
    h: 0.12,
    align: 'center',
    fontSize: 5.6,
    bold: true,
    color: readableOnAccent(theme.accent),
  });
  slide.addText(title, {
    ...baseText(theme),
    x: x + 0.48,
    y: y + 0.13,
    w: w - 0.62,
    h: 0.42,
    fontSize: metrics.copySize,
    bold: true,
    color: onPanel,
    breakLine: false,
  });
  if (detail) {
    slide.addText(detail, {
      ...baseText(theme),
      x: x + 0.16,
      y: y + 0.62,
      w: w - 0.32,
      h: Math.max(0.3, h - 0.76),
      fontSize: metrics.detailSize,
      color: mutedPanel,
      breakLine: false,
    });
  }
}

function addAdaptiveStats(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  config: AdaptiveLayoutConfig,
  x: number,
  y: number,
  w: number,
  h: number,
  vertical = false,
  count = 3,
  scale = 1
) {
  const stats = spec.stats?.slice(0, count) ?? [];
  const metrics = adaptiveMetrics(config, scale);
  stats.forEach((stat, index) => {
    const itemW = vertical
      ? w
      : (w - (stats.length - 1) * metrics.gap) / stats.length;
    const itemH = vertical
      ? (h - (stats.length - 1) * metrics.gap) / stats.length
      : h;
    const itemX = vertical ? x : x + index * (itemW + metrics.gap);
    const itemY = vertical ? y + index * (itemH + metrics.gap) : y;
    slide.addShape('roundRect', {
      x: itemX,
      y: itemY,
      w: itemW,
      h: itemH,
      rectRadius: 0.06,
      fill: { color: adaptivePanelColor(theme, config.emphasis) },
      line: { color: clean(theme.surfaceAlt), width: 0.8 },
    });
    slide.addText(stat.value, {
      ...displayText(theme),
      x: itemX + 0.12,
      y: itemY + 0.1,
      w: itemW - 0.24,
      h: Math.min(0.48, itemH * 0.42),
      fontSize: vertical ? 15 : 18,
      bold: true,
      color: clean(theme.accent),
    });
    slide.addText(stat.label.toUpperCase(), {
      ...baseText(theme),
      x: itemX + 0.12,
      y: itemY + itemH * 0.43,
      w: itemW - 0.24,
      h: 0.2,
      fontSize: 6.4,
      bold: true,
      charSpacing: 0.8,
    });
    if (itemH > 0.85 && stat.detail) {
      slide.addText(stat.detail, {
        ...baseText(theme),
        x: itemX + 0.12,
        y: itemY + itemH * 0.62,
        w: itemW - 0.24,
        h: itemH * 0.3,
        fontSize: 6.2,
        color: clean(theme.muted),
      });
    }
  });
}

function addAdaptiveVisual(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  config: AdaptiveLayoutConfig,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const accent = clean(config.emphasis === 1 ? theme.accent2 : theme.accent);
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: clean(theme.surface) },
    line: { color: clean(theme.surfaceAlt), width: 1 },
  });
  slide.addShape('ellipse', {
    x: x + w * 0.63,
    y: y + h * 0.08,
    w: w * 0.26,
    h: w * 0.26,
    fill: { color: accent, transparency: 72 },
    line: { transparency: 100 },
  });
  slide.addShape('ellipse', {
    x: x + w * 0.1,
    y: y + h * 0.47,
    w: w * 0.22,
    h: w * 0.22,
    fill: { color: clean(theme.accent2), transparency: 78 },
    line: { transparency: 100 },
  });
  slide.addShape('roundRect', {
    x: x + w * 0.18,
    y: y + h * 0.25,
    w: w * 0.48,
    h: h * 0.3,
    rectRadius: 0.05,
    fill: { color: accent, transparency: 14 },
    line: { transparency: 100 },
  });
  for (let index = 0; index < 3; index += 1) {
    slide.addShape('line', {
      x: x + w * 0.2,
      y: y + h * (0.66 + index * 0.07),
      w: w * (0.42 - index * 0.07),
      h: 0,
      line: {
        color: clean(theme.muted),
        transparency: 35,
        width: 2 - index * 0.35,
      },
    });
  }
  slide.addText(spec.visualLabel ?? 'Decision visual', {
    ...baseText(theme),
    x: x + 0.18,
    y: y + h - 0.38,
    w: w - 0.36,
    h: 0.2,
    fontSize: 6.5,
    bold: true,
    charSpacing: 0.7,
    color: clean(theme.muted),
  });
}

function addAdaptiveBullets(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  config: AdaptiveLayoutConfig,
  x: number,
  y: number,
  w: number,
  h: number,
  scale = 1
) {
  const metrics = adaptiveMetrics(config, scale);
  const bullets = spec.bullets?.slice(0, 3) ?? [];
  const rowH = h / Math.max(1, bullets.length);
  bullets.forEach((bullet, index) => {
    const itemY = y + index * rowH;
    slide.addShape('ellipse', {
      x,
      y: itemY + 0.1,
      w: 0.12,
      h: 0.12,
      fill: { color: clean(theme.accent) },
      line: { transparency: 100 },
    });
    slide.addText(bullet, {
      ...baseText(theme),
      x: x + 0.24,
      y: itemY,
      w: w - 0.24,
      h: Math.min(0.66, rowH - 0.04),
      fontSize: metrics.copySize,
      color: clean(theme.muted),
      breakLine: false,
    });
  });
}

function addAdaptiveBars(
  slide: PptxGenJS.Slide,
  theme: Theme,
  config: AdaptiveLayoutConfig,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const count = 8;
  const barGap = 0.12;
  const barW = (w - (count - 1) * barGap) / count;
  for (let index = 0; index < count; index += 1) {
    const ratio = 0.22 + ((config.id + index * 17) % 64) / 100;
    const barH = h * ratio;
    slide.addShape('roundRect', {
      x: x + index * (barW + barGap),
      y: y + h - barH,
      w: barW,
      h: barH,
      rectRadius: 0.03,
      fill: {
        color: clean(index % 2 ? theme.accent2 : theme.accent),
        transparency: index % 3 === 0 ? 8 : 24,
      },
      line: { transparency: 100 },
    });
  }
}

function addVerticalMotif(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  theme: Theme
) {
  const accent = clean(theme.accent);
  const accent2 = clean(theme.accent2);
  if (theme.motif === 'orbs' || theme.motif === 'neon') {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 5.65,
      y: -0.7,
      w: 2.4,
      h: 2.4,
      fill: { color: accent, transparency: 84 },
      line: { transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: -0.8,
      y: 10.9,
      w: 2.1,
      h: 2.1,
      fill: { color: accent2, transparency: 87 },
      line: { transparency: 100 },
    });
  } else if (theme.motif === 'grid' || theme.motif === 'blueprint') {
    for (let index = 0; index < 5; index += 1) {
      slide.addShape(pptx.ShapeType.line, {
        x: 5.25 + index * 0.34,
        y: 0.35,
        w: 0,
        h: 1.45,
        line: {
          color: clean(theme.surfaceAlt),
          transparency: theme.dark ? 28 : 8,
          width: 1,
        },
      });
      slide.addShape(pptx.ShapeType.line, {
        x: 5.25,
        y: 0.35 + index * 0.34,
        w: 1.36,
        h: 0,
        line: {
          color: clean(theme.surfaceAlt),
          transparency: theme.dark ? 28 : 8,
          width: 1,
        },
      });
    }
  } else if (theme.motif === 'waves') {
    slide.addShape(pptx.ShapeType.arc, {
      x: 4.9,
      y: 0.15,
      w: 2.3,
      h: 1.6,
      line: { color: accent, transparency: 55, width: 2 },
      fill: { color: accent, transparency: 100 },
    });
  } else if (theme.motif === 'paper' || theme.motif === 'editorial') {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 0.13,
      h: VERTICAL_SLIDE_H,
      fill: { color: accent },
      line: { transparency: 100 },
    });
  } else {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: VERTICAL_SLIDE_W,
      h: 0.1,
      fill: { color: accent },
      line: { transparency: 100 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: VERTICAL_SLIDE_H - 0.1,
      w: VERTICAL_SLIDE_W,
      h: 0.1,
      fill: { color: accent2 },
      line: { transparency: 100 },
    });
  }
}

function addVerticalFooter(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  template: SlideTemplate,
  theme: Theme,
  index: number
) {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.48,
    y: 12.83,
    w: 0.1,
    h: 0.1,
    fill: { color: clean(theme.accent) },
    line: { transparency: 100 },
  });
  slide.addText(`${template.name}  ·  Open Slides`, {
    ...baseText(theme),
    x: 0.65,
    y: 12.75,
    w: 3.5,
    h: 0.22,
    fontSize: 6.8,
    color: clean(theme.muted),
  });
  slide.addText(String(index + 1).padStart(2, '0'), {
    ...baseText(theme),
    x: 6.65,
    y: 12.73,
    w: 0.34,
    h: 0.24,
    fontSize: 7.2,
    bold: true,
    color: clean(theme.muted),
    align: 'right',
  });
}

function renderVerticalAdaptiveSlide(
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  index: number
) {
  const config = decodeAdaptiveLayout(spec.layoutId);
  const density = config.density;
  const margin = [0.58, 0.5, 0.42, 0.34][density];
  const gap = [0.24, 0.2, 0.16, 0.12][density];
  const scale = 0.82;
  const contentW = VERTICAL_SLIDE_W - margin * 2;
  const items = (
    spec.steps?.length
      ? spec.steps
      : spec.columns?.length
        ? spec.columns
        : (spec.bullets ?? []).map((title) => ({ title, detail: '' }))
  ).slice(0, 4);
  const displayItems = config.reversed ? [...items].reverse() : items;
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

  switch (config.arrangement) {
    case 'split': {
      const visualFirst = config.reversed || config.alignment === 3;
      const visualH =
        [4.1, 4.55, 3.65, 4.9][config.alignment] +
        [0, 0.3, -0.28, 0.48][config.emphasis];
      if (visualFirst) {
        addAdaptiveVisual(
          slide,
          spec,
          theme,
          config,
          margin,
          margin,
          contentW,
          visualH
        );
        addAdaptiveHeader(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + visualH + 0.35,
          contentW,
          scale
        );
        addAdaptiveBullets(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + visualH + 2.65,
          contentW,
          2.1,
          scale
        );
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          margin,
          10.75,
          contentW,
          1.35,
          false,
          3,
          scale
        );
      } else {
        addAdaptiveHeader(
          slide,
          spec,
          theme,
          config,
          margin,
          margin,
          contentW,
          scale
        );
        addAdaptiveBullets(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + 2.25,
          contentW,
          2.0,
          scale
        );
        addAdaptiveVisual(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + 4.55,
          contentW,
          visualH
        );
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + 4.85 + visualH,
          contentW,
          1.35,
          false,
          3,
          scale
        );
      }
      break;
    }
    case 'header-grid': {
      const visualH =
        [3.75, 3.35, 4.25, 4.75][config.alignment] +
        [0, 0.35, -0.3, 0.45][config.emphasis];
      if (config.reversed) {
        addAdaptiveVisual(
          slide,
          spec,
          theme,
          config,
          margin,
          margin,
          contentW,
          visualH
        );
        addAdaptiveHeader(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + visualH + 0.32,
          contentW,
          scale
        );
      } else {
        addAdaptiveHeader(
          slide,
          spec,
          theme,
          config,
          margin,
          margin,
          contentW,
          scale
        );
      }
      const gridY = config.reversed
        ? margin + visualH + 2.45
        : margin + 2.1 + (density === 0 ? 0.18 : 0);
      const rows = 2;
      const columns = 2;
      const cardW = (contentW - gap) / columns;
      const cardH =
        ([1.9, 1.75, 1.58, 1.42][density] +
          [0, 0.18, -0.14, 0.28][config.emphasis]) *
        1.05;
      displayItems.forEach((item, itemIndex) => {
        const col =
          config.alignment === 2
            ? columns - 1 - (itemIndex % columns)
            : itemIndex % columns;
        const stagger =
          config.alignment === 2 || config.emphasis === 1
            ? (itemIndex % columns) * 0.18
            : 0;
        addAdaptiveCard(
          slide,
          theme,
          config,
          margin + col * (cardW + gap),
          gridY + Math.floor(itemIndex / rows) * (cardH + gap) + stagger,
          cardW,
          cardH,
          item.title,
          item.detail,
          itemIndex,
          Boolean('highlight' in item && item.highlight),
          scale
        );
      });
      if (!config.reversed) {
        addAdaptiveVisual(
          slide,
          spec,
          theme,
          config,
          margin,
          gridY + rows * cardH + gap + 0.3,
          contentW,
          visualH
        );
      }
      break;
    }
    case 'spotlight-panels': {
      const heroH =
        [4.55, 4.95, 4.15, 5.25][config.alignment] +
        [0, 0.25, -0.3, 0.42][config.emphasis];
      const heroFill =
        config.emphasis === 3
          ? clean(theme.surface)
          : clean(config.emphasis === 1 ? theme.accent2 : theme.accent);
      const heroInk =
        config.emphasis === 3
          ? clean(theme.ink)
          : readableOnAccent(
              config.emphasis === 1 ? theme.accent2 : theme.accent
            );
      const renderHero = (y: number) => {
        slide.addShape('roundRect', {
          x: margin,
          y,
          w: contentW,
          h: heroH,
          rectRadius: 0.14,
          fill: { color: heroFill },
          line: {
            color: clean(theme.accent),
            transparency: config.emphasis === 3 ? 20 : 100,
          },
        });
        if (spec.eyebrow) {
          slide.addText(spec.eyebrow.toUpperCase(), {
            ...baseText(theme),
            x: margin + 0.34,
            y: y + 0.34,
            w: contentW - 0.68,
            h: 0.22,
            fontSize: 6.8,
            bold: true,
            charSpacing: 1.6,
            color: heroInk,
          });
        }
        slide.addText(leadValue, {
          ...displayText(theme),
          x: margin + 0.32,
          y: y + 0.7,
          w: contentW - 0.64,
          h: 1.08,
          fontSize: 40,
          bold: true,
          color: heroInk,
        });
        slide.addText(spec.title, {
          ...displayText(theme),
          x: margin + 0.34,
          y: y + 1.95,
          w: contentW - 0.68,
          h: 1.32,
          fontSize: 21 - density,
          bold: true,
          color: heroInk,
          breakLine: false,
        });
        slide.addText(leadDetail ?? '', {
          ...baseText(theme),
          x: margin + 0.34,
          y: y + heroH - 1.12,
          w: contentW - 0.68,
          h: 0.72,
          fontSize: 9.2 - density * 0.35,
          color: heroInk,
          breakLine: false,
        });
      };
      const renderSide = (y: number) => {
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          margin,
          y,
          contentW,
          1.55,
          false,
          2,
          scale
        );
        displayItems.slice(0, 2).forEach((item, itemIndex) => {
          addAdaptiveCard(
            slide,
            theme,
            config,
            margin,
            y + 1.82 + itemIndex * 1.55,
            contentW,
            1.38,
            item.title,
            item.detail,
            itemIndex,
            Boolean('highlight' in item && item.highlight),
            scale
          );
        });
      };
      if (config.reversed) {
        renderSide(margin);
        renderHero(margin + 5.1);
      } else {
        renderHero(margin);
        renderSide(margin + heroH + 0.35);
      }
      break;
    }
    case 'flow': {
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        margin,
        margin,
        contentW,
        scale
      );
      const startY = margin + 2.05;
      const cardH =
        [1.95, 1.8, 1.62, 1.45][density] +
        [0, 0.12, -0.1, 0.2][config.emphasis];
      slide.addShape('line', {
        x: margin + 0.22,
        y: startY + 0.2,
        w: 0,
        h: 3 * (cardH + gap) + cardH - 0.4,
        line: { color: clean(theme.accent), transparency: 35, width: 2 },
      });
      displayItems.forEach((item, itemIndex) => {
        const inset =
          (config.alignment === 3 && itemIndex % 2 ? 0.32 : 0) +
          (config.emphasis === 2 ? (itemIndex % 2 ? -0.08 : 0.08) : 0);
        addAdaptiveCard(
          slide,
          theme,
          config,
          margin + 0.38 + inset,
          startY + itemIndex * (cardH + gap),
          contentW - 0.38 - inset,
          cardH,
          item.title,
          item.detail,
          itemIndex,
          Boolean('highlight' in item && item.highlight),
          scale
        );
      });
      break;
    }
    case 'dashboard': {
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        margin,
        margin,
        contentW,
        scale
      );
      addAdaptiveStats(
        slide,
        spec,
        theme,
        config,
        margin,
        margin + 2.0,
        contentW,
        1.28,
        false,
        3,
        scale
      );
      const chartY = margin + 3.55;
      const chartH =
        [4.0, 4.35, 3.65, 4.7][config.alignment] +
        [0, 0.28, -0.25, 0.42][config.emphasis];
      slide.addShape('roundRect', {
        x: margin,
        y: chartY,
        w: contentW,
        h: chartH,
        rectRadius: 0.1,
        fill: { color: clean(theme.surface) },
        line: { color: clean(theme.surfaceAlt), width: 1 },
      });
      addAdaptiveBars(
        slide,
        theme,
        config,
        margin + 0.3,
        chartY + 0.42,
        contentW - 0.6,
        chartH - 1.05
      );
      slide.addText(spec.visualLabel ?? 'Decision dashboard', {
        ...baseText(theme),
        x: margin + 0.28,
        y: chartY + chartH - 0.42,
        w: contentW - 0.56,
        h: 0.22,
        fontSize: 6.4,
        bold: true,
        charSpacing: 0.8,
        color: clean(theme.muted),
      });
      const cardsY = chartY + chartH + 0.3;
      const cardW = (contentW - gap) / 2;
      displayItems.slice(0, 2).forEach((item, itemIndex) => {
        addAdaptiveCard(
          slide,
          theme,
          config,
          margin + itemIndex * (cardW + gap),
          cardsY,
          cardW,
          1.7,
          item.title,
          item.detail,
          itemIndex,
          Boolean('highlight' in item && item.highlight),
          scale
        );
      });
      break;
    }
    case 'editorial': {
      const visualH =
        [4.25, 4.75, 3.8, 5.1][config.alignment] +
        [0, 0.3, -0.28, 0.45][config.emphasis];
      if (config.reversed) {
        addAdaptiveHeader(
          slide,
          spec,
          theme,
          config,
          margin,
          margin,
          contentW,
          scale
        );
        addAdaptiveBullets(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + 2.45,
          contentW,
          2.0,
          scale
        );
        addAdaptiveVisual(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + 4.8,
          contentW,
          visualH
        );
      } else {
        addAdaptiveVisual(
          slide,
          spec,
          theme,
          config,
          margin,
          margin,
          contentW,
          visualH
        );
        slide.addShape('rect', {
          x: margin,
          y: margin + visualH + 0.35,
          w: contentW,
          h: 0.08,
          fill: { color: clean(theme.accent) },
          line: { transparency: 100 },
        });
        addAdaptiveHeader(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + visualH + 0.68,
          contentW,
          scale
        );
        addAdaptiveBullets(
          slide,
          spec,
          theme,
          config,
          margin,
          margin + visualH + 3.05,
          contentW,
          2.0,
          scale
        );
      }
      slide.addText(String(index + 1).padStart(2, '0'), {
        ...displayText(theme),
        x: margin,
        y: 11.45,
        w: 0.85,
        h: 0.45,
        fontSize: 18,
        bold: true,
        color: clean(theme.accent),
      });
      slide.addText(spec.type.toUpperCase(), {
        ...baseText(theme),
        x: margin + 0.95,
        y: 11.58,
        w: contentW - 0.95,
        h: 0.2,
        fontSize: 6.5,
        bold: true,
        charSpacing: 0.9,
        color: clean(theme.muted),
      });
      break;
    }
    case 'board': {
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        margin,
        margin,
        contentW,
        scale
      );
      const columns = (spec.columns ?? items).slice(0, 3);
      const startY = margin + 2.0;
      const cardH =
        [2.85, 2.65, 2.38, 2.12][density] +
        [0, 0.18, -0.12, 0.24][config.emphasis];
      columns.forEach((column, columnIndex) => {
        const xOffset = [
          0,
          columnIndex === 1 ? 0.28 : 0,
          columnIndex * 0.12,
          0,
        ][config.alignment];
        const y = startY + columnIndex * (cardH + gap);
        addAdaptiveCard(
          slide,
          theme,
          config,
          margin + xOffset,
          y,
          contentW - xOffset,
          cardH,
          column.title,
          column.detail,
          columnIndex,
          Boolean('highlight' in column && column.highlight),
          scale
        );
        slide.addShape('line', {
          x: margin + xOffset + 0.18,
          y: y + cardH - 0.54,
          w: contentW - xOffset - 0.36,
          h: 0,
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(
          items[columnIndex]?.title ?? spec.bullets?.[columnIndex] ?? '',
          {
            ...baseText(theme),
            x: margin + xOffset + 0.18,
            y: y + cardH - 0.4,
            w: contentW - xOffset - 0.36,
            h: 0.28,
            fontSize: 6.8,
            color: clean(theme.muted),
          }
        );
      });
      break;
    }
    case 'statement': {
      const align = adaptiveAlign(config);
      const panel = config.emphasis === 2;
      const panelY = margin + 1.0;
      const panelH =
        [5.8, 6.25, 5.35, 6.65][config.alignment] +
        [0, 0.3, -0.3, 0.45][config.emphasis];
      const ink = panel ? readableOnAccent(theme.accent) : clean(theme.ink);
      const muted = panel ? readableOnAccent(theme.accent) : clean(theme.muted);
      if (panel) {
        slide.addShape('roundRect', {
          x: margin,
          y: panelY,
          w: contentW,
          h: panelH,
          rectRadius: 0.16,
          fill: { color: clean(theme.accent) },
          line: { transparency: 100 },
        });
      }
      const x = margin + (panel ? 0.36 : 0);
      const w = contentW - (panel ? 0.72 : 0);
      const copyY = panelY + 0.62;
      if (spec.eyebrow) {
        slide.addText(spec.eyebrow.toUpperCase(), {
          ...baseText(theme),
          x,
          y: copyY,
          w,
          h: 0.24,
          align,
          fontSize: 7.2,
          bold: true,
          charSpacing: 1.7,
          color: panel ? ink : clean(theme.accent),
        });
      }
      slide.addText(spec.title, {
        ...displayText(theme),
        x,
        y: copyY + 0.55,
        w,
        h: 2.15,
        align,
        fontSize: 27 - density * 1.4,
        bold: true,
        color: ink,
        breakLine: false,
      });
      slide.addText(statementCopy ?? '', {
        ...baseText(theme),
        x,
        y: copyY + 3.0,
        w,
        h: 1.2,
        align,
        fontSize: 10.5 - density * 0.4,
        color: muted,
        breakLine: false,
      });
      if (spec.quoteBy) {
        slide.addText(spec.quoteBy, {
          ...baseText(theme),
          x,
          y: copyY + 4.35,
          w,
          h: 0.26,
          align,
          fontSize: 7,
          bold: true,
          color: muted,
        });
      }
      if (config.alignment === 3) {
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          margin,
          9.7,
          contentW,
          1.85,
          true,
          3,
          scale
        );
      } else {
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          margin,
          10.25,
          contentW,
          1.35,
          false,
          3,
          scale
        );
      }
      break;
    }
  }
}

function renderAdaptiveSlide(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  spec: SlideSpec,
  theme: Theme,
  index: number
) {
  const config = decodeAdaptiveLayout(spec.layoutId);
  const metrics = adaptiveMetrics(config);
  const margin = metrics.margin;
  const contentW = SLIDE_W - margin * 2;
  const items = (
    spec.steps?.length
      ? spec.steps
      : spec.columns?.length
        ? spec.columns
        : (spec.bullets ?? []).map((title) => ({ title, detail: '' }))
  ).slice(0, 4);
  const orderedItems = items;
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

  switch (config.arrangement) {
    case 'split': {
      const baseWidths = [
        [5.55, 6.1],
        [6.4, 5.25],
        [4.65, 7.0],
        [7.15, 4.5],
      ][config.alignment];
      const emphasisShift = [0, 0.38, -0.32, 0.56][config.emphasis];
      const widths = [
        baseWidths[0] + emphasisShift,
        baseWidths[1] - emphasisShift,
      ];
      const copyFirst = !config.reversed;
      const copyX = copyFirst ? margin : margin + widths[1] + metrics.gap;
      const visualX = copyFirst ? margin + widths[0] + metrics.gap : margin;
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        copyX,
        margin + 0.15,
        widths[0]
      );
      addAdaptiveBullets(
        slide,
        spec,
        theme,
        config,
        copyX,
        margin + 2.45,
        widths[0],
        2.55
      );
      addAdaptiveVisual(
        slide,
        spec,
        theme,
        config,
        visualX,
        margin + 0.12,
        widths[1],
        3.75
      );
      addAdaptiveStats(
        slide,
        spec,
        theme,
        config,
        visualX,
        margin + 4.05,
        widths[1],
        1.42
      );
      break;
    }
    case 'header-grid': {
      const headerY = config.reversed ? 5.18 : margin * 0.72;
      const gridY = config.reversed ? margin * 0.8 : 2.03;
      const visualW =
        (config.alignment === 3 ? 2.35 : 2.9) +
        [0, 0.48, -0.22, -0.52][config.emphasis];
      const gridW = contentW - visualW - metrics.gap;
      addAdaptiveHeader(slide, spec, theme, config, margin, headerY, contentW);
      addAdaptiveVisual(
        slide,
        spec,
        theme,
        config,
        margin + gridW + metrics.gap,
        gridY,
        visualW,
        config.reversed ? 4.3 : 3.95
      );
      const columns = config.density === 3 ? 4 : config.density === 0 ? 2 : 2;
      const rows = Math.ceil(Math.min(4, orderedItems.length) / columns);
      const cardW = (gridW - (columns - 1) * metrics.gap) / columns;
      const cardH =
        ((config.reversed ? 4.3 : 3.95) - (rows - 1) * metrics.gap) / rows;
      orderedItems.forEach((item, index) => {
        const col =
          config.alignment === 2
            ? columns - 1 - (index % columns)
            : index % columns;
        addAdaptiveCard(
          slide,
          theme,
          config,
          margin + col * (cardW + metrics.gap),
          gridY + Math.floor(index / columns) * (cardH + metrics.gap),
          cardW,
          cardH,
          item.title,
          item.detail,
          index,
          Boolean('highlight' in item && item.highlight)
        );
      });
      break;
    }
    case 'spotlight-panels': {
      const heroW =
        (config.alignment === 2 ? 7.3 : config.alignment === 1 ? 6.25 : 6.8) +
        [0, 0.5, -0.68, 0.24][config.emphasis];
      const sideW = contentW - heroW - metrics.gap;
      const heroX = config.reversed ? margin + sideW + metrics.gap : margin;
      const sideX = config.reversed ? margin : margin + heroW + metrics.gap;
      const heroFill =
        config.emphasis === 3
          ? clean(theme.surface)
          : clean(config.emphasis === 1 ? theme.accent2 : theme.accent);
      const heroInk =
        config.emphasis === 3
          ? clean(theme.ink)
          : readableOnAccent(
              config.emphasis === 1 ? theme.accent2 : theme.accent
            );
      slide.addShape('roundRect', {
        x: heroX,
        y: margin,
        w: heroW,
        h: 6.1,
        rectRadius: 0.12,
        fill: { color: heroFill },
        line: {
          color: clean(theme.accent),
          transparency: config.emphasis === 3 ? 20 : 100,
        },
      });
      if (spec.eyebrow) {
        slide.addText(spec.eyebrow.toUpperCase(), {
          ...baseText(theme),
          x: heroX + 0.38,
          y: margin + 0.38,
          w: heroW - 0.76,
          h: 0.24,
          fontSize: 7.5,
          bold: true,
          charSpacing: 1.8,
          color: heroInk,
        });
      }
      slide.addText(leadValue, {
        ...displayText(theme),
        x: heroX + 0.35,
        y: margin + 0.78,
        w: heroW - 0.7,
        h: 1.45,
        fontSize: 54,
        bold: true,
        color: heroInk,
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: heroX + 0.38,
        y: margin + 2.45,
        w: heroW - 0.76,
        h: 1.45,
        fontSize: metrics.titleSize,
        bold: true,
        color: heroInk,
        breakLine: false,
      });
      slide.addText(leadDetail ?? '', {
        ...baseText(theme),
        x: heroX + 0.38,
        y: margin + 4.12,
        w: heroW - 0.76,
        h: 1.2,
        fontSize: metrics.copySize,
        color: heroInk,
        breakLine: false,
      });
      addAdaptiveStats(
        slide,
        spec,
        theme,
        config,
        sideX,
        margin,
        sideW,
        2.85,
        true
      );
      orderedItems.slice(0, 2).forEach((item, index) => {
        addAdaptiveCard(
          slide,
          theme,
          config,
          sideX,
          margin + 3.02 + index * 1.55,
          sideW,
          1.4,
          item.title,
          item.detail,
          index
        );
      });
      break;
    }
    case 'flow': {
      const vertical = config.alignment === 1 || config.alignment === 3;
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        margin,
        margin * 0.75,
        vertical ? contentW : contentW * 0.86
      );
      if (vertical) {
        const flowW =
          config.alignment === 3 ? contentW * 0.53 : contentW * 0.59;
        const railW = contentW - flowW - metrics.gap * 2;
        const flowX = config.reversed
          ? margin + railW + metrics.gap * 2
          : margin;
        const railX = config.reversed
          ? margin
          : margin + flowW + metrics.gap * 2;
        slide.addShape('line', {
          x: flowX + flowW / 2,
          y: 2.0,
          w: 0,
          h: 4.65,
          line: { color: clean(theme.accent), transparency: 35, width: 2.2 },
        });
        orderedItems.forEach((item, index) => {
          const offset =
            (config.alignment === 3 && index % 2 ? 0.42 : 0) +
            (config.emphasis === 2 ? (index % 2 ? -0.18 : 0.18) : 0);
          addAdaptiveCard(
            slide,
            theme,
            config,
            flowX + offset,
            1.9 + index * 1.15,
            flowW - offset,
            1.0,
            item.title,
            item.detail,
            index
          );
        });
        addAdaptiveVisual(slide, spec, theme, config, railX, 1.9, railW, 2.82);
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          railX,
          4.94,
          railW,
          1.72,
          true,
          2
        );
      } else {
        slide.addShape('line', {
          x: margin,
          y: 4.0,
          w: contentW,
          h: 0,
          line: { color: clean(theme.accent), transparency: 35, width: 2.2 },
        });
        const cardW = (contentW - 3 * metrics.gap) / 4;
        orderedItems.forEach((item, index) => {
          const yOffset =
            (config.alignment === 2 ? (index % 2) * 0.38 : 0) +
            [
              0,
              index % 2 ? 0.32 : 0,
              index === 1 ? -0.22 : 0,
              index === 2 ? 0.24 : 0,
            ][config.emphasis];
          addAdaptiveCard(
            slide,
            theme,
            config,
            margin + index * (cardW + metrics.gap),
            2.72 + yOffset,
            cardW,
            2.25,
            item.title,
            item.detail,
            index
          );
        });
      }
      break;
    }
    case 'dashboard': {
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        margin,
        margin * 0.72,
        contentW
      );
      addAdaptiveStats(
        slide,
        spec,
        theme,
        config,
        margin,
        1.75,
        contentW,
        1.08
      );
      const sideW =
        (config.alignment === 2 ? 4.35 : 3.85) +
        [0, 0.48, -0.55, 0.22][config.emphasis];
      const chartW = contentW - sideW - metrics.gap;
      const chartX = config.reversed ? margin + sideW + metrics.gap : margin;
      const sideX = config.reversed ? margin : margin + chartW + metrics.gap;
      slide.addShape('roundRect', {
        x: chartX,
        y: 3.02,
        w: chartW,
        h: 3.55,
        rectRadius: 0.08,
        fill: { color: clean(theme.surface) },
        line: { color: clean(theme.surfaceAlt), width: 1 },
      });
      addAdaptiveBars(
        slide,
        theme,
        config,
        chartX + 0.32,
        3.42,
        chartW - 0.64,
        2.35
      );
      slide.addText(spec.visualLabel ?? 'Decision dashboard', {
        ...baseText(theme),
        x: chartX + 0.28,
        y: 6.12,
        w: chartW - 0.56,
        h: 0.22,
        fontSize: 6.8,
        bold: true,
        charSpacing: 0.8,
        color: clean(theme.muted),
      });
      orderedItems.slice(0, 2).forEach((item, index) => {
        addAdaptiveCard(
          slide,
          theme,
          config,
          sideX,
          3.02 + index * 1.85,
          sideW,
          1.68,
          item.title,
          item.detail,
          index
        );
      });
      break;
    }
    case 'editorial': {
      const visualW =
        (config.alignment === 1 ? 5.15 : config.alignment === 2 ? 4.2 : 4.75) +
        [0, 0.55, -0.38, -0.72][config.emphasis];
      const copyW = contentW - visualW - 1.0;
      const visualX = config.reversed ? margin + copyW + 0.72 : margin;
      const copyX = config.reversed ? margin : margin + visualW + 0.72;
      addAdaptiveVisual(
        slide,
        spec,
        theme,
        config,
        visualX,
        margin,
        visualW,
        6.0
      );
      slide.addShape('rect', {
        x: copyX,
        y: margin + 0.12,
        w: 0.08,
        h: 4.8,
        fill: { color: clean(theme.accent) },
        line: { transparency: 100 },
      });
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        copyX + 0.34,
        margin + 0.25,
        copyW - 0.34
      );
      addAdaptiveBullets(
        slide,
        spec,
        theme,
        config,
        copyX + 0.34,
        margin + 2.72,
        copyW - 0.34,
        2.35
      );
      slide.addText(String(index + 1).padStart(2, '0'), {
        ...displayText(theme),
        x: copyX + 0.34,
        y: margin + 5.22,
        w: 1.3,
        h: 0.5,
        fontSize: 22,
        bold: true,
        color: clean(theme.accent),
      });
      slide.addText(spec.type.toUpperCase(), {
        ...baseText(theme),
        x: copyX + 1.65,
        y: margin + 5.38,
        w: copyW - 1.7,
        h: 0.2,
        fontSize: 6.8,
        bold: true,
        charSpacing: 0.8,
        color: clean(theme.muted),
      });
      break;
    }
    case 'board': {
      addAdaptiveHeader(
        slide,
        spec,
        theme,
        config,
        margin,
        margin * 0.72,
        contentW
      );
      const columns = (spec.columns ?? orderedItems).slice(0, 3);
      const ratios = [
        [1, 1, 1],
        [0.28, 0.44, 0.28],
        [0.38, 0.24, 0.38],
        [0.24, 0.32, 0.44],
      ][config.alignment];
      const totalGap = 2 * metrics.gap;
      const ratioTotal = ratios.reduce((sum, ratio) => sum + ratio, 0);
      let cursor = margin;
      columns.forEach((column, index) => {
        const width = (contentW - totalGap) * (ratios[index] / ratioTotal);
        const orderedIndex = index;
        const source = columns[orderedIndex];
        const cardY =
          2.12 +
          [0, index === 1 ? 0.22 : 0, index === 0 ? 0.16 : -0.12, index * 0.1][
            config.emphasis
          ];
        addAdaptiveCard(
          slide,
          theme,
          config,
          cursor,
          cardY,
          width,
          3.85,
          source.title,
          source.detail,
          orderedIndex,
          (source as ComparisonItem).highlight
        );
        slide.addShape('line', {
          x: cursor + 0.18,
          y: cardY + 4.03,
          w: width - 0.36,
          h: 0,
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(
          orderedItems[orderedIndex]?.title ??
            spec.bullets?.[orderedIndex] ??
            '',
          {
            ...baseText(theme),
            x: cursor + 0.18,
            y: cardY + 4.16,
            w: width - 0.36,
            h: 0.42,
            fontSize: metrics.detailSize,
            color: clean(theme.muted),
          }
        );
        cursor += width + metrics.gap;
      });
      break;
    }
    case 'statement': {
      const align = adaptiveAlign(config);
      const statementW =
        (config.alignment === 0
          ? contentW * 0.78
          : config.alignment === 3
            ? contentW * 0.68
            : contentW * 0.82) * [1, 0.88, 1.04, 1.1][config.emphasis];
      const x =
        config.alignment === 3
          ? config.reversed
            ? margin + 3.15
            : margin
          : align === 'center'
            ? margin + (contentW - statementW) / 2
            : align === 'right'
              ? margin + contentW - statementW
              : margin;
      const contentShift = config.reversed && config.alignment !== 3 ? 1.08 : 0;
      if (config.emphasis === 2) {
        slide.addShape('roundRect', {
          x: x - 0.22,
          y: margin + 0.1 + contentShift,
          w: statementW + 0.44,
          h: 4.15,
          rectRadius: 0.12,
          fill: { color: clean(theme.accent) },
          line: { transparency: 100 },
        });
      }
      const ink =
        config.emphasis === 2
          ? readableOnAccent(theme.accent)
          : clean(theme.ink);
      const muted =
        config.emphasis === 2
          ? readableOnAccent(theme.accent)
          : clean(theme.muted);
      if (spec.eyebrow) {
        slide.addText(spec.eyebrow.toUpperCase(), {
          ...baseText(theme),
          x,
          y: margin + 0.35 + contentShift,
          w: statementW,
          h: 0.24,
          align,
          fontSize: 7.8,
          bold: true,
          charSpacing: 1.8,
          color: config.emphasis === 2 ? ink : clean(theme.accent),
        });
      }
      slide.addText(spec.title, {
        ...displayText(theme),
        x,
        y: margin + 0.78 + contentShift,
        w: statementW,
        h: 1.75,
        align,
        fontSize: metrics.titleSize + 8,
        bold: true,
        color: ink,
        breakLine: false,
      });
      slide.addText(statementCopy ?? '', {
        ...baseText(theme),
        x,
        y: margin + 2.78 + contentShift,
        w: statementW,
        h: 0.92,
        align,
        fontSize: metrics.copySize + 1.2,
        color: muted,
        breakLine: false,
      });
      if (spec.quoteBy) {
        slide.addText(spec.quoteBy, {
          ...baseText(theme),
          x,
          y: margin + 3.72 + contentShift,
          w: statementW,
          h: 0.24,
          align,
          fontSize: 7.4,
          bold: true,
          color: muted,
        });
      }
      if (config.alignment === 3) {
        const statsW = 2.85;
        const statsX = config.reversed ? margin : margin + contentW - statsW;
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          statsX,
          margin + 0.35,
          statsW,
          5.45,
          true
        );
      } else {
        addAdaptiveStats(
          slide,
          spec,
          theme,
          config,
          margin,
          config.reversed ? margin + 0.2 : 6.02,
          contentW,
          0.92
        );
      }
      break;
    }
  }
}

function renderSlide(
  pptx: PptxGenJS,
  template: SlideTemplate,
  spec: SlideSpec,
  theme: Theme,
  index: number
) {
  const slide = pptx.addSlide();
  slide.background = { color: clean(theme.background) };
  const vertical = template.format === 'vertical';
  if (vertical) addVerticalMotif(pptx, slide, theme);
  else addMotif(pptx, slide, theme);

  if (spec.layoutId !== undefined) {
    if (vertical) renderVerticalAdaptiveSlide(slide, spec, theme, index);
    else renderAdaptiveSlide(pptx, slide, spec, theme, index);
    if (vertical) addVerticalFooter(pptx, slide, template, theme, index);
    else addFooter(pptx, slide, template, theme, index);
    if (spec.notes) slide.addNotes(spec.notes);
    return;
  }

  switch (spec.type) {
    case 'cover': {
      slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
        ...baseText(theme),
        x: 0.78,
        y: 0.78,
        w: 4.5,
        h: 0.28,
        fontSize: 9,
        bold: true,
        charSpacing: 2,
        color: clean(theme.accent),
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: 0.74,
        y: 1.32,
        w: 6.85,
        h: 2.25,
        fontSize: spec.title.length > 48 ? 31 : 39,
        bold: true,
        breakLine: false,
      });
      slide.addText(spec.subtitle ?? '', {
        ...baseText(theme),
        x: 0.78,
        y: 4.03,
        w: 6.35,
        h: 0.98,
        fontSize: 16,
        color: clean(theme.muted),
        breakLine: false,
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.78,
        y: 5.48,
        w: 2.28,
        h: 0.55,
        rectRadius: 0.08,
        fill: { color: clean(theme.accent) },
        line: { transparency: 100 },
      });
      slide.addText('READY TO CUSTOMIZE', {
        ...baseText(theme),
        x: 0.78,
        y: 5.64,
        w: 2.28,
        h: 0.2,
        align: 'center',
        fontSize: 8.2,
        bold: true,
        color: readableOnAccent(theme.accent),
        charSpacing: 1.2,
      });
      addVisualCard(pptx, slide, theme, spec.visualLabel);
      break;
    }
    case 'agenda': {
      addHeader(slide, spec, theme);
      spec.steps?.forEach((step, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        addStepCard(
          pptx,
          slide,
          step,
          i,
          theme,
          0.78 + col * 6.0,
          2.0 + row * 1.95,
          5.5,
          1.48
        );
      });
      break;
    }
    case 'problem':
    case 'solution':
    case 'split': {
      addHeader(slide, spec, theme);
      slide.addText(spec.subtitle ?? '', {
        ...baseText(theme),
        x: 0.76,
        y: 1.85,
        w: 6.7,
        h: 0.55,
        fontSize: 15,
        color: clean(theme.muted),
      });
      addBullets(slide, spec.bullets ?? [], theme, 0.78, 2.72, 6.65, 12.2);
      addVisualCard(pptx, slide, theme, spec.visualLabel);
      break;
    }
    case 'stats': {
      addHeader(slide, spec, theme);
      spec.stats?.forEach((stat, i) => {
        const x = 0.78 + i * 4.08;
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y: 2.05,
          w: 3.55,
          h: 3.75,
          rectRadius: 0.1,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(stat.value, {
          ...displayText(theme),
          x: x + 0.28,
          y: 2.46,
          w: 2.9,
          h: 0.74,
          fontSize: 33,
          bold: true,
          color: clean(i === 1 ? theme.accent2 : theme.accent),
        });
        slide.addText(stat.label, {
          ...displayText(theme),
          x: x + 0.28,
          y: 3.36,
          w: 2.9,
          h: 0.42,
          fontSize: 14.5,
          bold: true,
        });
        slide.addText(stat.detail ?? '', {
          ...baseText(theme),
          x: x + 0.28,
          y: 4.02,
          w: 2.9,
          h: 1.1,
          fontSize: 10.5,
          color: clean(theme.muted),
          breakLine: false,
        });
      });
      break;
    }
    case 'process': {
      addHeader(slide, spec, theme);
      spec.steps?.forEach((step, i) => {
        addStepCard(
          pptx,
          slide,
          step,
          i,
          theme,
          0.78 + i * 3.08,
          2.22,
          2.68,
          3.1
        );
      });
      break;
    }
    case 'timeline': {
      addHeader(slide, spec, theme);
      slide.addShape(pptx.ShapeType.line, {
        x: 1.0,
        y: 3.18,
        w: 11.2,
        h: 0,
        line: { color: clean(theme.accent), width: 3, transparency: 15 },
      });
      spec.steps?.forEach((step, i) => {
        const x = 0.9 + i * 2.93;
        slide.addShape(pptx.ShapeType.ellipse, {
          x,
          y: 2.91,
          w: 0.54,
          h: 0.54,
          fill: { color: clean(i === 0 ? theme.accent : theme.surface) },
          line: { color: clean(theme.accent), width: 1.2 },
        });
        slide.addText(step.title, {
          ...displayText(theme),
          x: x - 0.16,
          y: 3.74,
          w: 1.55,
          h: 0.32,
          fontSize: 12,
          bold: true,
          color: clean(i === 0 ? theme.accent : theme.ink),
        });
        slide.addText(step.detail, {
          ...baseText(theme),
          x: x - 0.16,
          y: 4.17,
          w: 2.25,
          h: 1.25,
          fontSize: 9.4,
          color: clean(theme.muted),
          breakLine: false,
        });
      });
      break;
    }
    case 'comparison': {
      addHeader(slide, spec, theme);
      spec.columns
        ?.slice(0, 3)
        .forEach((item, i) =>
          addComparisonCard(
            pptx,
            slide,
            item,
            theme,
            0.78 + i * 4.08,
            2.02,
            3.55,
            3.82
          )
        );
      break;
    }
    case 'matrix': {
      addHeader(slide, spec, theme);
      spec.columns?.slice(0, 4).forEach((item, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        addComparisonCard(
          pptx,
          slide,
          item,
          theme,
          0.88 + col * 5.86,
          1.95 + row * 2.2,
          5.25,
          1.82
        );
      });
      break;
    }
    case 'team': {
      addHeader(slide, spec, theme);
      spec.columns?.slice(0, 3).forEach((person, i) => {
        const x = 0.78 + i * 4.08;
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y: 2.02,
          w: 3.55,
          h: 3.8,
          rectRadius: 0.1,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addShape(pptx.ShapeType.ellipse, {
          x: x + 1.23,
          y: 2.38,
          w: 1.08,
          h: 1.08,
          fill: {
            color: clean(person.highlight ? theme.accent : theme.surfaceAlt),
          },
          line: { transparency: 100 },
        });
        slide.addText(person.title, {
          ...displayText(theme),
          x: x + 0.35,
          y: 3.72,
          w: 2.85,
          h: 0.42,
          fontSize: 14,
          bold: true,
          align: 'center',
        });
        slide.addText(person.detail, {
          ...baseText(theme),
          x: x + 0.38,
          y: 4.35,
          w: 2.78,
          h: 1.12,
          fontSize: 9.8,
          color: clean(theme.muted),
          align: 'center',
          breakLine: false,
        });
      });
      break;
    }
    case 'quote': {
      slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
        ...baseText(theme),
        x: 0.8,
        y: 0.78,
        w: 4,
        h: 0.25,
        fontSize: 8.5,
        bold: true,
        charSpacing: 1.8,
        color: clean(theme.accent),
      });
      slide.addText('“', {
        ...displayText(theme),
        x: 0.7,
        y: 1.28,
        w: 1.1,
        h: 1.0,
        fontSize: 62,
        bold: true,
        color: clean(theme.accent),
      });
      slide.addText(spec.quote ?? spec.title, {
        ...displayText(theme),
        x: 1.55,
        y: 1.78,
        w: 9.95,
        h: 2.1,
        fontSize: 27,
        bold: true,
        breakLine: false,
      });
      slide.addShape(pptx.ShapeType.rect, {
        x: 1.6,
        y: 4.42,
        w: 1.0,
        h: 0.07,
        fill: { color: clean(theme.accent2) },
        line: { transparency: 100 },
      });
      slide.addText(spec.quoteBy ?? '', {
        ...baseText(theme),
        x: 1.58,
        y: 4.74,
        w: 6.5,
        h: 0.38,
        fontSize: 12,
        color: clean(theme.muted),
      });
      break;
    }
    case 'closing': {
      slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
        ...baseText(theme),
        x: 0.8,
        y: 0.82,
        w: 3.6,
        h: 0.25,
        fontSize: 8.5,
        bold: true,
        charSpacing: 1.8,
        color: clean(theme.accent),
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: 1.15,
        y: 1.55,
        w: 10.95,
        h: 1.6,
        fontSize: spec.title.length > 58 ? 29 : 35,
        bold: true,
        align: 'center',
        breakLine: false,
      });
      slide.addText(spec.subtitle ?? '', {
        ...baseText(theme),
        x: 2.15,
        y: 3.35,
        w: 8.95,
        h: 0.58,
        fontSize: 15,
        color: clean(theme.muted),
        align: 'center',
      });
      spec.bullets?.slice(0, 3).forEach((item, i) => {
        const x = 1.25 + i * 3.74;
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y: 4.45,
          w: 3.18,
          h: 0.86,
          rectRadius: 0.08,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(item, {
          ...baseText(theme),
          x: x + 0.2,
          y: 4.66,
          w: 2.78,
          h: 0.38,
          fontSize: 10.2,
          bold: true,
          align: 'center',
        });
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 5.3,
        y: 5.88,
        w: 2.72,
        h: 0.62,
        rectRadius: 0.08,
        fill: { color: clean(theme.accent) },
        line: { transparency: 100 },
      });
      slide.addText('MAKE IT YOURS', {
        ...baseText(theme),
        x: 5.3,
        y: 6.07,
        w: 2.72,
        h: 0.2,
        fontSize: 8.5,
        bold: true,
        align: 'center',
        color: readableOnAccent(theme.accent),
        charSpacing: 1.3,
      });
      break;
    }
    case 'poster': {
      renderPosterSlide(pptx, slide, spec, theme);
      break;
    }
    case 'section': {
      const sectionNumber = (
        spec.eyebrow?.match(/\d+/)?.[0] ?? String(index + 1)
      ).padStart(2, '0');
      slide.addText(sectionNumber, {
        ...displayText(theme),
        x: 0.55,
        y: 1.2,
        w: 3.35,
        h: 2.45,
        fontSize: 84,
        bold: true,
        color: clean(theme.accent),
        align: 'center',
      });
      slide.addShape(pptx.ShapeType.line, {
        x: 4.2,
        y: 0.9,
        w: 0,
        h: 5.7,
        line: { color: clean(theme.accent), width: 2 },
      });
      slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
        ...baseText(theme),
        x: 4.7,
        y: 0.95,
        w: 4.5,
        h: 0.28,
        fontSize: 8.5,
        bold: true,
        charSpacing: 1.8,
        color: clean(theme.accent),
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: 4.66,
        y: 1.42,
        w: 7.55,
        h: 1.6,
        fontSize: spec.title.length > 58 ? 27 : 34,
        bold: true,
        breakLine: false,
      });
      slide.addText(spec.subtitle ?? '', {
        ...baseText(theme),
        x: 4.7,
        y: 3.25,
        w: 6.9,
        h: 0.72,
        fontSize: 13.5,
        color: clean(theme.muted),
        breakLine: false,
      });
      addBullets(slide, spec.bullets ?? [], theme, 4.72, 4.38, 7.2, 11);
      break;
    }
    case 'editorial': {
      slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
        ...baseText(theme),
        x: 0.78,
        y: 0.68,
        w: 4.5,
        h: 0.28,
        fontSize: 8.5,
        bold: true,
        charSpacing: 1.8,
        color: clean(theme.accent),
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: 0.76,
        y: 1.1,
        w: 6.75,
        h: 2.1,
        fontSize: spec.title.length > 62 ? 24 : 30,
        bold: true,
        breakLine: false,
      });
      slide.addText(spec.subtitle ?? '', {
        ...baseText(theme),
        x: 0.78,
        y: 3.42,
        w: 6.45,
        h: 0.85,
        fontSize: 12.5,
        italic: true,
        color: clean(theme.muted),
        breakLine: false,
      });
      spec.bullets?.slice(0, 3).forEach((item, i) => {
        slide.addText(String(i + 1).padStart(2, '0'), {
          ...displayText(theme),
          x: 0.82,
          y: 4.62 + i * 0.62,
          w: 0.55,
          h: 0.25,
          fontSize: 9,
          bold: true,
          color: clean(theme.accent),
        });
        slide.addText(item, {
          ...baseText(theme),
          x: 1.42,
          y: 4.58 + i * 0.62,
          w: 5.85,
          h: 0.48,
          fontSize: 9.5,
          color: clean(theme.muted),
          breakLine: false,
        });
      });
      addVisualCard(
        pptx,
        slide,
        theme,
        spec.visualLabel,
        8.0,
        0.76,
        4.45,
        5.85
      );
      break;
    }
    case 'spotlight': {
      const [hero, ...support] = spec.stats ?? [];
      slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
        ...baseText(theme),
        x: 3.7,
        y: 0.62,
        w: 5.9,
        h: 0.28,
        align: 'center',
        fontSize: 8.5,
        bold: true,
        charSpacing: 1.8,
        color: clean(theme.accent),
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: 2.0,
        y: 1.0,
        w: 9.3,
        h: 0.55,
        align: 'center',
        fontSize: 20,
        bold: true,
      });
      slide.addText(hero?.value ?? spec.title, {
        ...displayText(theme),
        x: 1.0,
        y: 2.0,
        w: 11.35,
        h: 1.25,
        align: 'center',
        fontSize: 58,
        bold: true,
        color: clean(theme.accent),
      });
      slide.addText(hero?.label ?? '', {
        ...displayText(theme),
        x: 2.3,
        y: 3.38,
        w: 8.7,
        h: 0.45,
        align: 'center',
        fontSize: 16,
        bold: true,
      });
      slide.addText(hero?.detail ?? '', {
        ...baseText(theme),
        x: 2.5,
        y: 3.92,
        w: 8.3,
        h: 0.35,
        align: 'center',
        fontSize: 10.5,
        color: clean(theme.muted),
      });
      support.slice(0, 2).forEach((item, i) => {
        const x = 1.55 + i * 5.55;
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y: 4.82,
          w: 4.75,
          h: 1.25,
          rectRadius: 0.08,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(item.value, {
          ...displayText(theme),
          x: x + 0.25,
          y: 5.05,
          w: 1.55,
          h: 0.42,
          fontSize: 20,
          bold: true,
          color: clean(theme.accent2),
        });
        slide.addText(item.label, {
          ...baseText(theme),
          x: x + 1.72,
          y: 5.04,
          w: 2.7,
          h: 0.28,
          fontSize: 10.5,
          bold: true,
        });
        slide.addText(item.detail ?? '', {
          ...baseText(theme),
          x: x + 1.72,
          y: 5.42,
          w: 2.7,
          h: 0.32,
          fontSize: 8.3,
          color: clean(theme.muted),
        });
      });
      break;
    }
    case 'dashboard': {
      addHeader(slide, spec, theme, 0.42);
      spec.stats?.slice(0, 3).forEach((item, i) => {
        const x = 0.74 + i * 4.1;
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y: 1.65,
          w: 3.72,
          h: 1.75,
          rectRadius: 0.08,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(item.label.toUpperCase(), {
          ...baseText(theme),
          x: x + 0.25,
          y: 1.88,
          w: 3.15,
          h: 0.22,
          fontSize: 7.5,
          bold: true,
          color: clean(theme.muted),
          charSpacing: 1,
        });
        slide.addText(item.value, {
          ...displayText(theme),
          x: x + 0.25,
          y: 2.23,
          w: 3.1,
          h: 0.52,
          fontSize: 24,
          bold: true,
          color: clean(i === 1 ? theme.accent2 : theme.accent),
        });
        slide.addText(item.detail ?? '', {
          ...baseText(theme),
          x: x + 0.25,
          y: 2.88,
          w: 3.1,
          h: 0.28,
          fontSize: 8.5,
          color: clean(theme.muted),
        });
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.74,
        y: 3.72,
        w: 5.3,
        h: 2.55,
        rectRadius: 0.08,
        fill: { color: clean(theme.surface) },
        line: { color: clean(theme.surfaceAlt), width: 1 },
      });
      [0.42, 0.62, 0.5, 0.78, 0.58, 0.86, 0.7, 0.95, 0.8, 1.05].forEach(
        (height, i) => {
          slide.addShape(pptx.ShapeType.rect, {
            x: 1.02 + i * 0.43,
            y: 5.82 - height,
            w: 0.24,
            h: height,
            fill: { color: clean(i % 2 ? theme.accent2 : theme.accent) },
            line: { transparency: 100 },
          });
        }
      );
      spec.columns?.slice(0, 3).forEach((item, i) => {
        const y = 3.72 + i * 0.9;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 6.35,
          y,
          w: 6.05,
          h: 0.72,
          rectRadius: 0.06,
          fill: {
            color: clean(item.highlight ? theme.accent : theme.surface),
            transparency: item.highlight ? 8 : 0,
          },
          line: { color: clean(theme.surfaceAlt), width: 0.8 },
        });
        slide.addText(item.title, {
          ...displayText(theme),
          x: 6.62,
          y: y + 0.14,
          w: 1.55,
          h: 0.25,
          fontSize: 10.5,
          bold: true,
          color: item.highlight
            ? readableOnAccent(theme.accent)
            : clean(theme.ink),
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x: 8.18,
          y: y + 0.12,
          w: 3.92,
          h: 0.34,
          fontSize: 8.2,
          color: item.highlight
            ? readableOnAccent(theme.accent)
            : clean(theme.muted),
        });
      });
      break;
    }
    case 'funnel': {
      addHeader(slide, spec, theme);
      spec.steps?.slice(0, 4).forEach((item, i) => {
        const x = 0.85 + i * 0.48;
        const w = 11.65 - i * 0.96;
        const y = 1.95 + i * 1.12;
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y,
          w,
          h: 0.88,
          rectRadius: 0.07,
          fill: { color: clean(i % 2 ? theme.accent2 : theme.accent) },
          line: { transparency: 100 },
        });
        slide.addText(String(i + 1), {
          ...baseText(theme),
          x: x + 0.22,
          y: y + 0.28,
          w: 0.4,
          h: 0.22,
          fontSize: 10,
          bold: true,
          align: 'center',
          color: readableOnAccent(i % 2 ? theme.accent2 : theme.accent),
        });
        slide.addText(item.title, {
          ...displayText(theme),
          x: x + 0.72,
          y: y + 0.14,
          w: 3.1,
          h: 0.3,
          fontSize: 12.5,
          bold: true,
          color: readableOnAccent(i % 2 ? theme.accent2 : theme.accent),
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x: x + 3.85,
          y: y + 0.12,
          w: w - 5.35,
          h: 0.48,
          fontSize: 8.7,
          color: readableOnAccent(i % 2 ? theme.accent2 : theme.accent),
        });
        slide.addText(String(i + 1).padStart(2, '0'), {
          ...displayText(theme),
          x: x + w - 1.25,
          y: y + 0.19,
          w: 0.9,
          h: 0.32,
          align: 'right',
          fontSize: 15,
          bold: true,
          color: readableOnAccent(i % 2 ? theme.accent2 : theme.accent),
        });
      });
      break;
    }
    case 'lanes': {
      addHeader(slide, spec, theme);
      spec.columns?.slice(0, 3).forEach((item, i) => {
        const y = 1.95 + i * 1.48;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.78,
          y,
          w: 11.75,
          h: 1.18,
          rectRadius: 0.07,
          fill: { color: clean(theme.surface) },
          line: {
            color: clean(item.highlight ? theme.accent : theme.surfaceAlt),
            width: item.highlight ? 1.6 : 1,
          },
        });
        slide.addText(String(i + 1).padStart(2, '0'), {
          ...displayText(theme),
          x: 1.05,
          y: y + 0.34,
          w: 0.75,
          h: 0.35,
          fontSize: 17,
          bold: true,
          color: clean(theme.accent),
        });
        slide.addText(item.title, {
          ...displayText(theme),
          x: 2.05,
          y: y + 0.3,
          w: 2.8,
          h: 0.42,
          fontSize: 13,
          bold: true,
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x: 5.05,
          y: y + 0.24,
          w: 6.95,
          h: 0.58,
          fontSize: 10.3,
          color: clean(theme.muted),
        });
      });
      break;
    }
    case 'kanban': {
      addHeader(slide, spec, theme);
      spec.steps?.slice(0, 4).forEach((item, i) => {
        const x = 0.68 + i * 3.13;
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y: 1.92,
          w: 2.82,
          h: 4.55,
          rectRadius: 0.07,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addShape(pptx.ShapeType.rect, {
          x,
          y: 1.92,
          w: 2.82,
          h: 0.52,
          fill: { color: clean(i === 0 ? theme.accent : theme.surfaceAlt) },
          line: { transparency: 100 },
        });
        slide.addText(`${i + 1} · ${item.title}`, {
          ...displayText(theme),
          x: x + 0.18,
          y: 2.08,
          w: 2.45,
          h: 0.22,
          fontSize: 9.5,
          bold: true,
          color: i === 0 ? readableOnAccent(theme.accent) : clean(theme.ink),
        });
        slide.addShape(pptx.ShapeType.roundRect, {
          x: x + 0.22,
          y: 2.76,
          w: 2.38,
          h: 1.7,
          rectRadius: 0.06,
          fill: { color: clean(theme.background) },
          line: { color: clean(theme.surfaceAlt), width: 0.8 },
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x: x + 0.4,
          y: 2.98,
          w: 2.02,
          h: 1.15,
          fontSize: 9.2,
          color: clean(theme.muted),
          breakLine: false,
        });
        slide.addShape(pptx.ShapeType.roundRect, {
          x: x + 0.22,
          y: 4.78,
          w: 2.38,
          h: 0.42,
          rectRadius: 0.05,
          fill: { color: clean(theme.surfaceAlt), transparency: 20 },
          line: { transparency: 100 },
        });
        slide.addShape(pptx.ShapeType.roundRect, {
          x: x + 0.22,
          y: 5.38,
          w: 1.72,
          h: 0.34,
          rectRadius: 0.05,
          fill: { color: clean(theme.surfaceAlt), transparency: 35 },
          line: { transparency: 100 },
        });
      });
      break;
    }
    case 'storyboard': {
      addHeader(slide, spec, theme);
      spec.steps?.slice(0, 3).forEach((item, i) => {
        const x = 0.75 + i * 4.15;
        slide.addShape(pptx.ShapeType.rect, {
          x,
          y: 1.9,
          w: 3.68,
          h: 2.55,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.ink), width: 1.2 },
        });
        slide.addShape(pptx.ShapeType.ellipse, {
          x: x + 0.3,
          y: 2.28,
          w: 0.82,
          h: 0.82,
          fill: { color: clean(theme.accent) },
          line: { transparency: 100 },
        });
        slide.addShape(pptx.ShapeType.rect, {
          x: x + 1.42,
          y: 2.35,
          w: 1.65,
          h: 0.18,
          fill: { color: clean(theme.surfaceAlt) },
          line: { transparency: 100 },
        });
        slide.addShape(pptx.ShapeType.rect, {
          x: x + 1.42,
          y: 2.78,
          w: 1.24,
          h: 0.18,
          fill: { color: clean(theme.surfaceAlt), transparency: 20 },
          line: { transparency: 100 },
        });
        slide.addText(String(i + 1), {
          ...displayText(theme),
          x: x + 2.88,
          y: 3.48,
          w: 0.58,
          h: 0.6,
          fontSize: 28,
          bold: true,
          color: clean(theme.accent2),
          align: 'right',
        });
        slide.addText(item.title, {
          ...displayText(theme),
          x,
          y: 4.78,
          w: 3.55,
          h: 0.38,
          fontSize: 13.5,
          bold: true,
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x,
          y: 5.28,
          w: 3.55,
          h: 0.9,
          fontSize: 9.5,
          color: clean(theme.muted),
          breakLine: false,
        });
      });
      break;
    }
    case 'gallery': {
      addHeader(slide, spec, theme);
      const positions = [
        [0.75, 1.85, 4.25, 4.55],
        [5.25, 1.85, 3.35, 2.08],
        [8.85, 1.85, 3.72, 2.08],
        [5.25, 4.25, 7.32, 2.15],
      ];
      spec.columns?.slice(0, 4).forEach((item, i) => {
        const [x, y, w, h] = positions[i];
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y,
          w,
          h,
          rectRadius: 0.08,
          fill: {
            color: clean(item.highlight ? theme.accent : theme.surface),
            transparency: item.highlight ? 5 : 0,
          },
          line: {
            color: clean(item.highlight ? theme.accent : theme.surfaceAlt),
            width: 1,
          },
        });
        slide.addShape(pptx.ShapeType.ellipse, {
          x: x + w - 1.25,
          y: y + 0.28,
          w: 0.78,
          h: 0.78,
          fill: {
            color: clean(item.highlight ? theme.accent2 : theme.accent),
            transparency: 12,
          },
          line: { transparency: 100 },
        });
        slide.addText(item.title, {
          ...displayText(theme),
          x: x + 0.3,
          y: y + h - 1.05,
          w: w - 0.6,
          h: 0.32,
          fontSize: 12.5,
          bold: true,
          color: item.highlight
            ? readableOnAccent(theme.accent)
            : clean(theme.ink),
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x: x + 0.3,
          y: y + h - 0.62,
          w: w - 0.6,
          h: 0.38,
          fontSize: 8.7,
          color: item.highlight
            ? readableOnAccent(theme.accent)
            : clean(theme.muted),
        });
      });
      break;
    }
    case 'radial': {
      slide.addShape(pptx.ShapeType.ellipse, {
        x: 0.78,
        y: 1.15,
        w: 4.9,
        h: 4.9,
        fill: { color: clean(theme.surface) },
        line: { color: clean(theme.accent), width: 3 },
      });
      slide.addText(spec.eyebrow?.toUpperCase() ?? '', {
        ...baseText(theme),
        x: 1.38,
        y: 2.05,
        w: 3.7,
        h: 0.28,
        align: 'center',
        fontSize: 8.2,
        bold: true,
        charSpacing: 1.5,
        color: clean(theme.accent),
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: 1.35,
        y: 2.55,
        w: 3.75,
        h: 1.55,
        align: 'center',
        valign: 'middle',
        fontSize: spec.title.length > 58 ? 17 : 21,
        bold: true,
        breakLine: false,
      });
      spec.columns?.slice(0, 4).forEach((item, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 6.35 + col * 3.35;
        const y = 1.55 + row * 2.35;
        const nodeMidY = y + 0.85;
        const upward = nodeMidY < 3.58;
        slide.addShape(pptx.ShapeType.line, {
          x: 5.55,
          y: upward ? nodeMidY : 3.58,
          w: x - 5.55,
          h: Math.abs(nodeMidY - 3.58),
          flipV: upward,
          line: { color: clean(theme.accent), transparency: 45, width: 1.2 },
        });
        slide.addShape(pptx.ShapeType.roundRect, {
          x,
          y,
          w: 3.05,
          h: 1.82,
          rectRadius: 0.08,
          fill: {
            color: clean(item.highlight ? theme.accent : theme.surface),
            transparency: item.highlight ? 5 : 0,
          },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(item.title, {
          ...displayText(theme),
          x: x + 0.24,
          y: y + 0.24,
          w: 2.55,
          h: 0.32,
          fontSize: 12,
          bold: true,
          color: item.highlight
            ? readableOnAccent(theme.accent)
            : clean(theme.ink),
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x: x + 0.24,
          y: y + 0.72,
          w: 2.55,
          h: 0.82,
          fontSize: 8.7,
          color: item.highlight
            ? readableOnAccent(theme.accent)
            : clean(theme.muted),
          breakLine: false,
        });
      });
      break;
    }
    case 'memo': {
      slide.addShape(pptx.ShapeType.rect, {
        x: 0.78,
        y: 0.55,
        w: 11.78,
        h: 6.25,
        fill: { color: clean(theme.surface) },
        line: { color: clean(theme.surfaceAlt), width: 1 },
      });
      slide.addShape(pptx.ShapeType.rect, {
        x: 0.78,
        y: 1.0,
        w: 11.78,
        h: 0.08,
        fill: { color: clean(theme.accent) },
        line: { transparency: 100 },
      });
      slide.addText(spec.eyebrow?.toUpperCase() ?? 'BRIEFING', {
        ...baseText(theme),
        x: 1.1,
        y: 0.72,
        w: 4.5,
        h: 0.22,
        fontSize: 8.5,
        bold: true,
        charSpacing: 1.5,
        color: clean(theme.accent),
      });
      slide.addText('OPEN SLIDES BRIEFING', {
        ...baseText(theme),
        x: 9.2,
        y: 0.72,
        w: 2.9,
        h: 0.22,
        align: 'right',
        fontSize: 7.5,
        bold: true,
        color: clean(theme.muted),
        charSpacing: 1,
      });
      slide.addText(spec.title, {
        ...displayText(theme),
        x: 1.1,
        y: 1.42,
        w: 10.4,
        h: 1.35,
        fontSize: spec.title.length > 64 ? 24 : 30,
        bold: true,
        breakLine: false,
      });
      slide.addText(spec.subtitle ?? '', {
        ...baseText(theme),
        x: 1.12,
        y: 2.94,
        w: 9.7,
        h: 0.38,
        fontSize: 11.5,
        color: clean(theme.muted),
      });
      spec.bullets?.slice(0, 4).forEach((item, i) => {
        const y = 3.62 + i * 0.68;
        slide.addShape(pptx.ShapeType.line, {
          x: 1.1,
          y: y - 0.12,
          w: 10.6,
          h: 0,
          line: { color: clean(theme.surfaceAlt), width: 0.8 },
        });
        slide.addText(String(i + 1).padStart(2, '0'), {
          ...displayText(theme),
          x: 1.12,
          y,
          w: 0.55,
          h: 0.28,
          fontSize: 10,
          bold: true,
          color: clean(theme.accent),
        });
        slide.addText(item, {
          ...baseText(theme),
          x: 1.85,
          y: y - 0.02,
          w: 9.7,
          h: 0.44,
          fontSize: 10.3,
          color: clean(theme.ink),
          breakLine: false,
        });
      });
      break;
    }
    case 'schedule': {
      addHeader(slide, spec, theme);
      slide.addShape(pptx.ShapeType.line, {
        x: 1.18,
        y: 2.0,
        w: 0,
        h: 4.45,
        line: { color: clean(theme.accent), width: 2 },
      });
      spec.steps?.slice(0, 4).forEach((item, i) => {
        const y = 1.92 + i * 1.13;
        slide.addShape(pptx.ShapeType.ellipse, {
          x: 0.94,
          y,
          w: 0.48,
          h: 0.48,
          fill: { color: clean(i === 0 ? theme.accent : theme.surface) },
          line: { color: clean(theme.accent), width: 1.2 },
        });
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 1.68,
          y: y - 0.08,
          w: 10.65,
          h: 0.85,
          rectRadius: 0.06,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addText(item.title, {
          ...displayText(theme),
          x: 1.95,
          y: y + 0.08,
          w: 2.75,
          h: 0.32,
          fontSize: 11.2,
          bold: true,
        });
        slide.addText(item.detail, {
          ...baseText(theme),
          x: 4.78,
          y: y + 0.08,
          w: 7.2,
          h: 0.45,
          fontSize: 9.3,
          color: clean(theme.muted),
        });
      });
      break;
    }
    case 'checklist': {
      addHeader(slide, spec, theme);
      spec.bullets?.slice(0, 5).forEach((item, i) => {
        const y = 1.9 + i * 0.92;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.92,
          y,
          w: 11.35,
          h: 0.68,
          rectRadius: 0.06,
          fill: { color: clean(theme.surface) },
          line: { color: clean(theme.surfaceAlt), width: 1 },
        });
        slide.addShape(pptx.ShapeType.ellipse, {
          x: 1.15,
          y: y + 0.15,
          w: 0.38,
          h: 0.38,
          fill: { color: clean(theme.accent) },
          line: { transparency: 100 },
        });
        slide.addText('✓', {
          ...baseText(theme),
          x: 1.15,
          y: y + 0.18,
          w: 0.38,
          h: 0.22,
          align: 'center',
          fontSize: 10,
          bold: true,
          color: readableOnAccent(theme.accent),
        });
        slide.addText(item, {
          ...baseText(theme),
          x: 1.78,
          y: y + 0.13,
          w: 9.85,
          h: 0.4,
          fontSize: 10.5,
          color: clean(theme.ink),
        });
      });
      break;
    }
  }

  addFooter(pptx, slide, template, theme, index);
  if (spec.notes) slide.addNotes(spec.notes);
}

export async function downloadTemplate(
  template: SlideTemplate,
  customization?: TemplateCustomization
) {
  const { default: PptxGenJS } = await import('pptxgenjs');
  const exportTemplate = personalizeTemplate(template, customization);
  const pptx = new PptxGenJS();
  if (exportTemplate.format === 'vertical') {
    pptx.defineLayout({
      name: 'LAYOUT_VERTICAL_SOCIAL',
      width: VERTICAL_SLIDE_W,
      height: VERTICAL_SLIDE_H,
    });
    pptx.layout = 'LAYOUT_VERTICAL_SOCIAL';
  } else {
    pptx.layout = 'LAYOUT_WIDE';
  }
  pptx.author = 'Open Slides';
  pptx.company = 'Open Slides';
  pptx.subject = exportTemplate.description;
  pptx.title = `${exportTemplate.name} presentation template`;
  pptx.theme = {
    headFontFace: fontFace(
      resolveTheme(exportTemplate, customization).displayFont
    ),
    bodyFontFace: fontFace(resolveTheme(exportTemplate, customization).font),
  };

  const theme = resolveTheme(exportTemplate, customization);
  exportTemplate.slides.forEach((spec, index) =>
    renderSlide(pptx, exportTemplate, spec, theme, index)
  );
  await pptx.writeFile({
    fileName: `${exportTemplate.id}-open-slides.pptx`,
    compression: true,
  });
}
