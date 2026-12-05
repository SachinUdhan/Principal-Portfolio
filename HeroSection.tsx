import { ArrowDownRight, Mail } from 'lucide-react';
import type { HeroContent } from '../types/portfolio';
import { themeConfig } from '../config/theme';

interface HeroSectionProps {
  data: HeroContent;
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--color-border-light)] bg-[var(--color-ivory)] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural corner grid hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Executive Identity */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-accessible)]">
              <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden="true" />
              <span>{data.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-serif-display text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--color-navy)] sm:text-5xl lg:text-[3.6rem]"
            >
              {data.principalName}
            </h1>

            <p className="mt-3 text-base font-medium tracking-wide text-[var(--color-slate)] sm:text-lg">
              {data.credentialsSummary}
            </p>

            <div className="mt-6 border-l-2 border-[var(--color-gold)] pl-5">
              <p className="text-base leading-relaxed text-[var(--color-charcoal)] sm:text-[1.08rem]">
                {data.visionSummary}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-navy)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-white)] transition-colors hover:bg-[var(--color-navy-dark)]"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4 text-[var(--color-gold)]" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-navy)]/25 bg-[var(--color-white)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-navy)] transition-colors hover:border-[var(--color-gold)] hover:bg-[var(--color-ivory)]"
              >
                <Mail className="h-4 w-4 text-[var(--color-gold-accessible)]" />
                <span>{data.secondaryCtaLabel}</span>
              </a>
            </div>

            {/* Key Executive Metrics Strip */}
            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--color-border-light)] pt-7 sm:grid-cols-3">
              {data.metrics.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-slate)]">
                    {metric.label}
                  </dt>
                  <dd className="mt-1.5 font-serif-display text-xl font-semibold leading-snug text-[var(--color-navy)] sm:text-[1.35rem]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Executive Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:ml-auto lg:max-w-none">
              {/* Subtle offset architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 left-3 top-3 hidden border border-[var(--color-gold)]/55 sm:block"
              />

              <figure className="relative overflow-hidden border border-[var(--color-border-light)] bg-[var(--color-white)] p-3 shadow-[0_24px_60px_-34px_rgba(20,36,58,0.35)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-navy)]">
                  {data.portraitSrc ? (
                    <img
                      src={data.portraitSrc}
                      alt={data.portraitAlt}
                      className="h-full w-full object-cover object-top"
                      loading="eager"
                      decoding="async"
                    />
                  ) : (
                    /* Dignified studio-frame placeholder when no verified portrait is configured */
                    <div className="relative flex h-full w-full flex-col items-center justify-between p-8 text-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-4 border border-[var(--color-gold)]/30"
                      />
                      <span className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)]">
                        Executive Portrait Slot
                      </span>

                      <div className="relative z-10 flex flex-col items-center">
                        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[var(--color-gold)]/45 bg-[var(--color-navy-dark)]/70">
                          <svg
                            viewBox="0 0 80 80"
                            className="h-16 w-16 text-[var(--color-gold)]/75"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle cx="40" cy="28" r="12" stroke="currentColor" strokeWidth="1.5" />
                            <path
                              d="M18 66c0-11.5 9.8-20 22-20s22 8.5 22 20"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                        <p className="mt-5 font-serif-display text-xl font-medium text-[var(--color-ivory)]">
                          {data.portraitPlaceholderLabel}
                        </p>
                        <p className="mt-2 max-w-[23ch] text-xs leading-relaxed text-[var(--color-ivory)]/70">
                          Replace <code className="text-[var(--color-gold)]">portraitSrc</code> in{' '}
                          <code className="text-[var(--color-gold)]">portfolioContent.ts</code> with
                          a verified studio photograph.
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[var(--color-ivory)]/60">
                        <span>{themeConfig.branding.monogram}</span>
                        <span aria-hidden="true">·</span>
                        <span>4:5 Editorial Ratio</span>
                      </div>
                    </div>
                  )}
                </div>

                <figcaption className="flex items-center justify-between gap-4 border-t border-[var(--color-border-light)] bg-[var(--color-white)] px-2 pt-3.5 pb-1">
                  <div className="min-w-0">
                    <p className="truncate font-serif-display text-lg font-semibold text-[var(--color-navy)]">
                      {data.principalName}
                    </p>
                    <p className="truncate text-xs text-[var(--color-slate)]">
                      {data.designation} · {data.schoolName}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rotate-45 border border-[var(--color-gold)] bg-[var(--color-gold)]/30"
                  />
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
