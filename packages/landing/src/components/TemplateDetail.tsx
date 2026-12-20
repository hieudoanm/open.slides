'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  PiArrowLeft,
  PiArrowRight,
  PiDownloadSimple,
  PiGoogleLogo,
  PiShareNetwork,
  PiStar,
  PiX,
} from 'react-icons/pi';
import { accentSwatches, fontChoices } from '@/data/templates';
import type { SlideTemplate, TemplateCustomization } from '@/types';
import { personalizeTemplate } from '@/lib/customize';
import { resolveTheme } from '@/lib/pptx';
import SlidePreview from './SlidePreview';

interface TemplateDetailProps {
  template: SlideTemplate;
  favorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onDownload: (
    template: SlideTemplate,
    customization: TemplateCustomization
  ) => Promise<void>;
}

export default function TemplateDetail({
  template,
  favorite,
  onClose,
  onToggleFavorite,
  onDownload,
}: TemplateDetailProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [customization, setCustomization] = useState<TemplateCustomization>({});
  const [downloading, setDownloading] = useState<
    'powerpoint' | 'google' | null
  >(null);
  const [showGoogleHelp, setShowGoogleHelp] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight')
        setSlideIndex((index) =>
          Math.min(template.slides.length - 1, index + 1)
        );
      if (event.key === 'ArrowLeft')
        setSlideIndex((index) => Math.max(0, index - 1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, template.slides.length]);

  const theme = useMemo(
    () => resolveTheme(template, customization),
    [template, customization]
  );
  const previewTemplate = useMemo(
    () => personalizeTemplate(template, customization),
    [template, customization]
  );
  const slide = previewTemplate.slides[slideIndex];
  const activeThemeVariantId =
    customization.themeId ?? template.themeVariants?.[0]?.id;

  const copyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?template=${template.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Copy template link', url);
    }
  };

  const download = async (mode: 'powerpoint' | 'google') => {
    setDownloading(mode);
    try {
      if (mode === 'google') {
        window.open(
          'https://slides.google.com',
          '_blank',
          'noopener,noreferrer'
        );
        setShowGoogleHelp(true);
      }
      await onDownload(template, customization);
    } finally {
      setDownloading(null);
    }
  };

  const update = (key: keyof TemplateCustomization, value: string) => {
    setCustomization((current) => ({ ...current, [key]: value }));
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onMouseDown={(event) =>
        event.target === event.currentTarget && onClose()
      }>
      <section
        className="bg-base-200 border-base-300 mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="template-detail-title">
        <header className="bg-base-100 border-base-300 flex items-start justify-between gap-4 border-b p-5 sm:p-6">
          <div>
            <div className="badge badge-primary badge-outline font-bold">
              {template.category} · {template.difficulty} ·{' '}
              {template.slides.length} slides ·{' '}
              {template.format === 'vertical' ? '9:16 vertical' : '16:9 wide'}
            </div>
            <h2
              id="template-detail-title"
              className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              {template.name}
            </h2>
            <p className="text-base-content/60 mt-2 max-w-3xl">
              {template.description}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              className="btn btn-outline btn-sm"
              type="button"
              onClick={copyShareLink}>
              <PiShareNetwork /> {copied ? 'Copied' : 'Share'}
            </button>
            <button
              className={`btn btn-sm btn-circle ${favorite ? 'btn-warning' : 'btn-outline'}`}
              type="button"
              onClick={() => onToggleFavorite(template.id)}
              aria-label="Toggle favorite">
              <PiStar className={favorite ? 'fill-current' : ''} />
            </button>
            <button
              className="btn btn-sm btn-circle btn-outline"
              type="button"
              onClick={onClose}
              aria-label="Close template preview">
              <PiX />
            </button>
          </div>
        </header>

        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[21rem_minmax(0,1fr)]">
          <aside
            className="order-2 grid content-start gap-4 lg:order-1"
            aria-label="Template controls">
            <section className="card bg-base-100 border-base-300 border shadow-sm">
              <div className="card-body p-5">
                <h3 className="card-title text-lg font-black">Export</h3>
                <p className="text-base-content/60 text-sm">
                  Generate a real .pptx locally in your browser. It works in
                  PowerPoint, Keynote, LibreOffice, and imports into Google
                  Slides.
                </p>
                <button
                  className="btn btn-primary w-full"
                  type="button"
                  onClick={() => download('powerpoint')}
                  disabled={downloading !== null}>
                  <PiDownloadSimple />{' '}
                  {downloading === 'powerpoint'
                    ? 'Generating…'
                    : 'Download PowerPoint'}
                </button>
                <button
                  className="btn btn-outline w-full"
                  type="button"
                  onClick={() => download('google')}
                  disabled={downloading !== null}>
                  <PiGoogleLogo />{' '}
                  {downloading === 'google'
                    ? 'Preparing…'
                    : 'Download + open Google Slides'}
                </button>
                {showGoogleHelp && (
                  <div className="alert alert-success mt-2 text-sm">
                    <div>
                      <strong className="mb-1 block">
                        Google Slides import
                      </strong>
                      <ol className="list-decimal pl-5">
                        <li>
                          Open the downloaded .pptx from your downloads folder.
                        </li>
                        <li>
                          In Google Slides, choose File → Import slides →
                          Upload.
                        </li>
                        <li>Select all slides and keep the original theme.</li>
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            </section>

            <section className="card bg-base-100 border-base-300 border shadow-sm">
              <div className="card-body p-5">
                <h3 className="card-title text-lg font-black">
                  Visual identity
                </h3>
                {template.themeVariants?.length ? (
                  <>
                    <label className="label-text text-xs font-black tracking-wider uppercase opacity-60">
                      Theme system
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {template.themeVariants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          className={`btn btn-outline btn-sm h-auto min-h-0 justify-start gap-2 px-2 py-2 text-left ${
                            activeThemeVariantId === variant.id
                              ? 'btn-primary'
                              : ''
                          }`}
                          onClick={() => update('themeId', variant.id)}
                          aria-pressed={activeThemeVariantId === variant.id}
                          aria-label={`Use ${variant.name} theme`}>
                          <span className="flex shrink-0 -space-x-1">
                            {[
                              variant.theme.background,
                              variant.theme.accent,
                              variant.theme.accent2,
                            ].map((color) => (
                              <span
                                key={color}
                                className="border-base-100 h-4 w-4 rounded-full border"
                                style={{ background: color }}
                              />
                            ))}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-xs font-bold">
                            {variant.name.replace(
                              / (Pitch|Business|Keynote|Launch|Marketing|Update|Education|Proposal|Roadmap|Portfolio|Report|Webinar|Creative|Event|Finance|Nonprofit)$/,
                              ''
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                ) : null}
                <label className="label-text mt-3 text-xs font-black tracking-wider uppercase opacity-60">
                  Accent color
                </label>
                <div className="flex flex-wrap gap-2">
                  {accentSwatches.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`h-8 w-8 rounded-full border-2 border-white shadow ring-offset-2 transition ${(customization.accent ?? theme.accent) === color ? 'ring-neutral ring-2' : 'ring-1 ring-black/10'}`}
                      style={{ background: color }}
                      onClick={() => update('accent', color)}
                      aria-label={`Use accent color ${color}`}
                    />
                  ))}
                </div>
                <label
                  htmlFor="font-choice"
                  className="label-text mt-3 text-xs font-black tracking-wider uppercase opacity-60">
                  Font personality
                </label>
                <select
                  id="font-choice"
                  className="select select-bordered w-full"
                  value={customization.font ?? theme.font}
                  onChange={(event) =>
                    setCustomization((current) => ({
                      ...current,
                      font: event.target.value,
                      displayFont: event.target.value,
                    }))
                  }>
                  {fontChoices.map((font) => (
                    <option key={font.label} value={font.value}>
                      {font.label}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            <section className="card bg-base-100 border-base-300 border shadow-sm">
              <div className="card-body p-5">
                <h3 className="card-title text-lg font-black">Make it yours</h3>
                <p className="text-base-content/60 text-sm">
                  Optional copy overrides update live and are included in the
                  exported deck.
                </p>
                {[
                  ['company', 'Brand / company', template.content.company],
                  ['product', 'Presentation title', template.content.product],
                  ['audience', 'Audience', template.content.audience],
                  [
                    'callToAction',
                    'Closing ask',
                    template.content.callToAction,
                  ],
                ].map(([key, label, placeholder]) => (
                  <label key={key} className="form-control">
                    <span className="label-text mt-2 text-xs font-black tracking-wider uppercase opacity-60">
                      {label}
                    </span>
                    <input
                      className="input input-bordered mt-1 w-full"
                      value={
                        (customization[key as keyof TemplateCustomization] as
                          string | undefined) ?? ''
                      }
                      placeholder={placeholder}
                      onChange={(event) =>
                        update(
                          key as keyof TemplateCustomization,
                          event.target.value
                        )
                      }
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="card bg-base-100 border-base-300 border shadow-sm">
              <div className="card-body p-5">
                <h3 className="card-title text-lg font-black">Included</h3>
                <div className="flex flex-wrap gap-2">
                  {previewTemplate.slides.map((item, index) => (
                    <button
                      key={`${item.type}-${index}`}
                      type="button"
                      className={`btn btn-xs ${index === slideIndex ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => setSlideIndex(index)}>
                      {String(index + 1).padStart(2, '0')} {item.type}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </aside>

          <div className="order-1 min-w-0 lg:order-2">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <SlidePreview
                spec={slide}
                theme={theme}
                format={template.format}
                index={slideIndex}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                className="btn btn-outline btn-sm"
                type="button"
                onClick={() => setSlideIndex((index) => Math.max(0, index - 1))}
                disabled={slideIndex === 0}>
                <PiArrowLeft /> Previous
              </button>
              <span className="text-sm font-bold opacity-60">
                {slideIndex + 1} / {template.slides.length}
              </span>
              <button
                className="btn btn-outline btn-sm"
                type="button"
                onClick={() =>
                  setSlideIndex((index) =>
                    Math.min(template.slides.length - 1, index + 1)
                  )
                }
                disabled={slideIndex === template.slides.length - 1}>
                Next <PiArrowRight />
              </button>
            </div>
            <div
              className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-5"
              aria-label="Slide thumbnails">
              {previewTemplate.slides.map((item, index) => (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  className={`overflow-hidden rounded-lg border-2 transition hover:-translate-y-0.5 ${index === slideIndex ? 'border-primary opacity-100' : 'border-transparent opacity-70'}`}
                  onClick={() => setSlideIndex(index)}
                  aria-label={`Show slide ${index + 1}: ${item.title}`}>
                  <SlidePreview
                    spec={item}
                    theme={theme}
                    format={template.format}
                    index={index}
                    compact
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
