'use client';

import type { CSSProperties } from 'react';
import { PiStar } from 'react-icons/pi';
import type { SlideTemplate } from '@/types';
import SlidePreview from './SlidePreview';

interface TemplateCardProps {
  template: SlideTemplate;
  favorite: boolean;
  onOpen: (template: SlideTemplate) => void;
  onToggleFavorite: (id: string) => void;
}

export default function TemplateCard({
  template,
  favorite,
  onOpen,
  onToggleFavorite,
}: TemplateCardProps) {
  return (
    <article
      className="card bg-base-100 border-base-300 group overflow-hidden border shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl"
      style={{ '--card-accent': template.theme.accent } as CSSProperties}>
      <button
        className="from-base-200 to-base-100 relative block w-full cursor-pointer border-0 bg-gradient-to-br p-3 text-left"
        type="button"
        onClick={() => onOpen(template)}
        aria-label={`Open ${template.name}`}>
        <div className="template-card-media overflow-hidden rounded-xl shadow-lg">
          <SlidePreview
            spec={template.slides[0]}
            theme={template.theme}
            format={template.format}
            compact
          />
        </div>
        <span className="badge badge-neutral absolute top-5 right-5 opacity-0 shadow-lg transition group-hover:opacity-100">
          Open template
        </span>
      </button>
      <div className="card-body gap-4 p-5">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="badge badge-primary badge-outline text-xs font-bold">
              {template.category}
            </span>
            <span className="badge badge-outline text-xs font-bold">
              {template.slides.length} slides
            </span>
            <span
              className={`badge text-xs font-bold ${template.format === 'vertical' ? 'badge-secondary' : 'badge-outline'}`}>
              {template.format === 'vertical' ? '9:16 vertical' : '16:9 wide'}
            </span>
          </div>
          <h3 className="card-title text-xl font-black tracking-tight">
            {template.name}
          </h3>
          <p className="text-base-content/60 mt-2 line-clamp-2 min-h-12 text-sm">
            {template.tagline}
          </p>
        </div>
        <div className="card-actions items-center justify-between">
          <button
            className="btn btn-outline btn-sm"
            type="button"
            onClick={() => onOpen(template)}>
            Preview
          </button>
          <button
            className={`btn btn-sm btn-circle ${favorite ? 'btn-warning' : 'btn-ghost'}`}
            type="button"
            onClick={() => onToggleFavorite(template.id)}
            aria-label={
              favorite
                ? `Remove ${template.name} from favorites`
                : `Save ${template.name} to favorites`
            }>
            <PiStar className={favorite ? 'fill-current' : ''} />
          </button>
        </div>
      </div>
    </article>
  );
}
