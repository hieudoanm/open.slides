'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  PiArrowRight,
  PiCheckCircle,
  PiDownloadSimple,
  PiFilePpt,
  PiFunnel,
  PiGoogleLogo,
  PiMagnifyingGlass,
  PiStar,
} from 'react-icons/pi';
import TemplateCard from '@/components/TemplateCard';
import TemplateDetail from '@/components/TemplateDetail';
import SlidePreview from '@/components/SlidePreview';
import { categories, templates } from '@/data/templates';
import type {
  Category,
  SlideFormat,
  SlideTemplate,
  TemplateCustomization,
} from '@/types';
import { downloadTemplate } from '@/lib/pptx';

type SortMode = 'popular' | 'name' | 'slides';

const FAVORITES_KEY = 'open-slides-favorites';

function loadFavorites() {
  if (typeof window === 'undefined') return new Set<string>();
  try {
    return new Set(
      JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]') as string[]
    );
  } catch {
    return new Set<string>();
  }
}

export default function OpenSlidesApp() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | Category>('All');
  const [format, setFormat] = useState<'All' | SlideFormat>('All');
  const [sortMode, setSortMode] = useState<SortMode>('popular');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(() =>
    loadFavorites()
  );
  const [selectedTemplate, setSelectedTemplate] =
    useState<SlideTemplate | null>(null);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const id = new URLSearchParams(window.location.search).get('template');
      const linkedTemplate = templates.find((template) => template.id === id);
      if (linkedTemplate) setSelectedTemplate(linkedTemplate);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredTemplates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return templates
      .filter(
        (template) => category === 'All' || template.category === category
      )
      .filter((template) => format === 'All' || template.format === format)
      .filter((template) => !favoritesOnly || favorites.has(template.id))
      .filter((template) => {
        if (!normalizedQuery) return true;
        return [
          template.name,
          template.tagline,
          template.description,
          template.category,
          template.tone,
          ...template.useCases,
          ...(template.themeVariants?.flatMap((variant) => [
            variant.name,
            variant.description,
          ]) ?? []),
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery);
      })
      .sort((a, b) => {
        if (sortMode === 'name') return a.name.localeCompare(b.name);
        if (sortMode === 'slides') return b.slides.length - a.slides.length;
        return b.popularity - a.popularity;
      });
  }, [category, favorites, favoritesOnly, format, query, sortMode]);

  const featured =
    templates.find((template) => template.featured) ?? templates[0];
  const totalSlides = templates.reduce(
    (sum, template) => sum + template.slides.length,
    0
  );

  const toggleFavorite = (id: string) => {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openTemplate = (template: SlideTemplate) => {
    setSelectedTemplate(template);
    window.history.replaceState(null, '', `?template=${template.id}#templates`);
  };

  const closeTemplate = () => {
    setSelectedTemplate(null);
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.hash
    );
  };

  const handleDownload = async (
    template: SlideTemplate,
    customization: TemplateCustomization
  ) => {
    await downloadTemplate(template, customization);
  };

  return (
    <main className="bg-base-200/40">
      <section className="relative overflow-hidden">
        <div className="bg-primary/10 absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl" />
        <div className="bg-secondary/10 absolute top-24 right-0 h-96 w-96 rounded-full blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <div className="badge badge-primary badge-lg h-auto max-w-full gap-2 px-4 py-3 text-center leading-tight font-bold whitespace-normal">
              <PiFilePpt /> PowerPoint-ready · Google Slides-friendly
            </div>
            <h1 className="mt-6 max-w-3xl text-5xl leading-[0.95] font-black tracking-[-0.07em] text-balance sm:text-6xl lg:text-7xl">
              Presentation and social templates ready before your coffee is.
            </h1>
            <p className="text-base-content/65 mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
              Browse polished wide deck systems and vertical social templates,
              preview every slide, customize the copy and visual identity, then
              export a real .pptx directly from your browser.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#templates" className="btn btn-primary btn-lg">
                Browse {templates.length} templates <PiArrowRight />
              </a>
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() => openTemplate(featured)}>
                Preview featured deck
              </button>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                [templates.length, 'template systems'],
                [totalSlides, 'editable slides'],
                [0, 'accounts required'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="stat bg-base-100 border-base-300 rounded-2xl border p-5 shadow-sm">
                  <div className="stat-value text-3xl font-black">{value}</div>
                  <div className="stat-desc text-sm font-semibold">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="from-primary/25 to-secondary/20 absolute inset-8 -rotate-2 rounded-[2rem] bg-gradient-to-br blur-sm" />
            <div className="relative rotate-1 drop-shadow-2xl">
              <SlidePreview
                spec={featured.slides[0]}
                theme={featured.theme}
                format={featured.format}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-base-300 bg-base-100/70 border-y">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap justify-center gap-2 px-5 py-4">
          {[
            [PiDownloadSimple, 'Instant .pptx export'],
            [PiGoogleLogo, 'Google Slides import flow'],
            [PiCheckCircle, 'Speaker notes included'],
            [PiFilePpt, 'Editable PowerPoint objects'],
            [PiStar, 'No upload required'],
          ].map(([Icon, label]) => (
            <span
              key={label as string}
              className="badge badge-outline badge-lg gap-2 px-4 py-3 font-semibold">
              <Icon /> {label as string}
            </span>
          ))}
        </div>
      </section>

      <section
        id="templates"
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-16 lg:py-24">
        <div className="max-w-3xl">
          <div className="badge badge-primary badge-outline font-bold">
            Template library
          </div>
          <h2 className="mt-4 text-4xl leading-none font-black tracking-[-0.05em] text-balance sm:text-5xl">
            Pick a deck system, not a blank slide.
          </h2>
          <p className="text-base-content/65 mt-4 text-lg">
            Every template includes a complete narrative arc. Choose wide 16:9
            systems for meetings and presentations, or vertical 9:16 systems for
            Instagram, TikTok, Shorts, and mobile-first social posts.
          </p>
        </div>

        <div className="card bg-base-100 border-base-300 mt-8 border shadow-sm">
          <div className="card-body grid gap-4 p-4 lg:grid-cols-[1fr_13rem_auto] lg:items-end">
            <label className="form-control w-full">
              <span className="label-text mb-1 text-xs font-black tracking-wider uppercase opacity-60">
                Search templates
              </span>
              <span className="input input-bordered flex w-full items-center gap-2">
                <PiMagnifyingGlass className="opacity-50" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try pitch, roadmap, report, webinar…"
                  className="grow bg-transparent outline-none"
                />
              </span>
            </label>
            <label className="form-control w-full">
              <span className="label-text mb-1 text-xs font-black tracking-wider uppercase opacity-60">
                Sort by
              </span>
              <select
                className="select select-bordered w-full"
                value={sortMode}
                onChange={(event) =>
                  setSortMode(event.target.value as SortMode)
                }>
                <option value="popular">Most popular</option>
                <option value="name">Name</option>
                <option value="slides">Slide count</option>
              </select>
            </label>
            <button
              type="button"
              className={`btn ${favoritesOnly ? 'btn-warning' : 'btn-outline'}`}
              onClick={() => setFavoritesOnly((value) => !value)}>
              <PiStar /> Favorites
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Slide formats">
          {(
            [
              ['All', 'All formats'],
              ['wide', 'Wide 16:9'],
              ['vertical', 'Vertical 9:16'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`btn btn-sm ${format === value ? 'btn-secondary' : 'btn-outline'}`}
              onClick={() => setFormat(value)}>
              {label}
            </button>
          ))}
        </div>

        <div
          className="mt-5 flex flex-wrap gap-2"
          aria-label="Template categories">
          <button
            type="button"
            className={`btn btn-sm ${category === 'All' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setCategory('All')}>
            All
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`btn btn-sm ${category === item ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>

        {filteredTemplates.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                favorite={favorites.has(template.id)}
                onOpen={openTemplate}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="card bg-base-100 border-base-300 mt-8 border border-dashed">
            <div className="card-body items-center py-14 text-center">
              <PiFunnel className="text-base-content/30 h-10 w-10" />
              <h3 className="text-2xl font-black">No templates found</h3>
              <p className="text-base-content/60">
                Try removing the favorites filter or searching for a broader use
                case.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                  setFormat('All');
                  setFavoritesOnly(false);
                }}>
                Reset filters
              </button>
            </div>
          </div>
        )}
      </section>

      <section id="workflow" className="bg-base-100 border-base-300 border-y">
        <div className="mx-auto w-full max-w-7xl px-5 py-16 lg:py-24">
          <div className="max-w-2xl">
            <div className="badge badge-secondary badge-outline font-bold">
              Workflow
            </div>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
              From template to publication in three steps.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [
                '01',
                'Preview the full narrative',
                'Inspect every slide before committing. The flow is already structured around a clear decision or action.',
              ],
              [
                '02',
                'Customize the system',
                'Change colors, typography, brand copy, audience, and closing ask. Everything updates live before export.',
              ],
              [
                '03',
                'Export and publish anywhere',
                'Download a real wide or vertical PowerPoint file locally, then present it, post it, or import it into Google Slides.',
              ],
            ].map(([step, title, body]) => (
              <article
                key={step}
                className="card bg-base-200/60 border-base-300 border shadow-sm">
                <div className="card-body">
                  <span className="text-primary text-sm font-black tracking-widest">
                    {step}
                  </span>
                  <h3 className="card-title text-xl font-black">{title}</h3>
                  <p className="text-base-content/65">{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-16 lg:py-24">
        <div className="max-w-2xl">
          <div className="badge badge-accent badge-outline font-bold">FAQ</div>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
            Built for fast, practical reuse.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            [
              'Can I use these in Google Slides?',
              'Yes. Download the .pptx, open Google Slides, then use File → Import slides → Upload. The detail view includes a guided import flow.',
            ],
            [
              'Are these actual PowerPoint files?',
              'Yes. The app uses pptxgenjs in the browser to generate a real .pptx file with editable text boxes, shapes, speaker notes, colors, and layouts.',
            ],
            [
              'Do I need an account or upload content?',
              'No. Templates are generated locally in your browser. Favorites are stored in localStorage on your device.',
            ],
            [
              'What should I customize first?',
              'Replace placeholder metrics, customer proof, team roles, and visual cards with your real material. The structure is ready; the evidence should be yours.',
            ],
            [
              'Can I use vertical templates for Instagram or TikTok?',
              'Yes. Vertical systems use a 9:16 portrait canvas for mobile-first social posts and export as portrait .pptx files that can be edited, rendered, or imported into Google Slides.',
            ],
          ].map(([question, answer], index) => (
            <details
              key={question}
              className="collapse-arrow bg-base-100 border-base-300 collapse border"
              open={index === 0}>
              <summary className="collapse-title font-bold">{question}</summary>
              <div className="collapse-content text-base-content/65">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {selectedTemplate && (
        <TemplateDetail
          key={selectedTemplate.id}
          template={selectedTemplate}
          favorite={favorites.has(selectedTemplate.id)}
          onClose={closeTemplate}
          onToggleFavorite={toggleFavorite}
          onDownload={handleDownload}
        />
      )}
    </main>
  );
}
