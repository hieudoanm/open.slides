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

const SLIDE_W = 13.333;
const SLIDE_H = 7.5;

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
  return {
    ...template.theme,
    accent: customization?.accent ?? template.theme.accent,
    font: customization?.font ?? template.theme.font,
    displayFont:
      customization?.displayFont ??
      customization?.font ??
      template.theme.displayFont,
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
  label = 'Visual placeholder'
) {
  const x = 8.15;
  const y = 1.48;
  const w = 4.35;
  const h = 4.95;
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.12,
    fill: { color: clean(theme.surface) },
    line: { color: clean(theme.surfaceAlt), width: 1.2 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: x + 0.28,
    y: y + 0.34,
    w: w - 0.56,
    h: 0.22,
    fill: { color: clean(theme.accent), transparency: 30 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + 0.35,
    y: y + 0.95,
    w: 1.2,
    h: 1.2,
    fill: { color: clean(theme.accent), transparency: 12 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + 1.12,
    y: y + 1.48,
    w: 1.55,
    h: 1.55,
    fill: { color: clean(theme.accent2), transparency: 18 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 2.25,
    y: y + 1.02,
    w: 1.62,
    h: 0.55,
    fill: { color: clean(theme.surfaceAlt) },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 2.25,
    y: y + 1.76,
    w: 1.28,
    h: 0.42,
    fill: { color: clean(theme.surfaceAlt), transparency: 25 },
    line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 0.36,
    y: y + 3.15,
    w: w - 0.72,
    h: 0.84,
    fill: { color: clean(theme.surfaceAlt), transparency: 18 },
    line: { transparency: 100 },
  });
  slide.addText(label, {
    ...baseText(theme),
    x: x + 0.35,
    y: y + 4.33,
    w: w - 0.7,
    h: 0.25,
    align: 'center',
    fontSize: 8,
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

function renderSlide(
  pptx: PptxGenJS,
  template: SlideTemplate,
  spec: SlideSpec,
  theme: Theme,
  index: number
) {
  const slide = pptx.addSlide();
  slide.background = { color: clean(theme.background) };
  addMotif(pptx, slide, theme);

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
  pptx.layout = 'LAYOUT_WIDE';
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
