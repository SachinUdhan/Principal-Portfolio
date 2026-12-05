import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryCategory, GalleryContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface GallerySectionProps {
  data: GalleryContent;
}

export function GallerySection({ data }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? data.items
      : data.items.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  return (
    <SectionShell id="gallery" surface="ivory" ariaLabelledBy="gallery-heading">
      <Reveal>
        <SectionHeader
          id="gallery-heading"
          index={data.sectionIndex}
          eyebrow={data.eyebrow}
          heading={data.heading}
          intro={data.intro}
        />
      </Reveal>

      {/* Category Filter */}
      <Reveal delayMs={60}>
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {data.categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'bg-[var(--color-navy)] text-[var(--color-white)]'
                    : 'border border-[var(--color-border-light)] bg-[var(--color-white)] text-[var(--color-charcoal)] hover:border-[var(--color-gold)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Gallery Grid */}
      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {visibleItems.map((item, idx) => (
          <figure
            key={item.id}
            className="group overflow-hidden border border-[var(--color-border-light)] bg-[var(--color-white)] transition-colors hover:border-[var(--color-gold)]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Inspect photograph: ${item.title}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[var(--color-navy)] text-left focus-visible:outline-offset-[-3px]"
            >
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-gold)]/50 bg-[var(--color-navy)]/90 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ivory)] opacity-90 transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                <span>Inspect</span>
              </span>
            </button>

            <figcaption className="p-6">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.15em]">
                <span className="text-[var(--color-gold-accessible)]">{item.category}</span>
                <span className="font-mono text-[var(--color-slate)]">{item.year}</span>
              </div>
              <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[var(--color-navy)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-charcoal)]">
                {item.caption}
              </p>
              <p className="mt-3 text-xs font-medium text-[var(--color-slate)]">
                {item.locationOrEvent}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-navy-dark)]/92 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl border border-[var(--color-gold)]/45 bg-[var(--color-white)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border-light)] px-5 py-3.5">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold-accessible)]">
                {activeLightboxItem.category} · {lightboxIndex! + 1} / {visibleItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-border-light)] text-[var(--color-navy)] hover:border-[var(--color-gold)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[var(--color-navy)]">
              <img
                src={activeLightboxItem.imageSrc}
                alt={activeLightboxItem.imageAlt}
                className="h-full w-full object-contain"
              />

              {visibleItems.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-sm border border-[var(--color-gold)]/50 bg-[var(--color-navy)]/85 p-2.5 text-[var(--color-ivory)] hover:bg-[var(--color-navy)]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm border border-[var(--color-gold)]/50 bg-[var(--color-navy)]/85 p-2.5 text-[var(--color-ivory)] hover:bg-[var(--color-navy)]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="p-6">
              <h3
                id="lightbox-title"
                className="font-serif-display text-2xl font-semibold text-[var(--color-navy)]"
              >
                {activeLightboxItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-charcoal)]">
                {activeLightboxItem.caption}
              </p>
              <p className="mt-2 text-xs font-medium text-[var(--color-slate)]">
                {activeLightboxItem.locationOrEvent} · {activeLightboxItem.year}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </SectionShell>
  );
}
