import type { AboutContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface AboutSectionProps {
  data: AboutContent;
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <SectionShell id="about" surface="white" ariaLabelledBy="about-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Editorial Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionHeader
                id="about-heading"
                index={data.sectionIndex}
                eyebrow={data.eyebrow}
                heading={data.heading}
              />

              <blockquote className="mt-8 border-l-2 border-[var(--color-gold)] bg-[var(--color-ivory)] p-6 sm:p-7">
                <p className="font-serif-display text-xl italic leading-relaxed text-[var(--color-navy)] sm:text-[1.35rem]">
                  {data.pullQuote}
                </p>
                <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-gold-accessible)]">
                  {data.pullQuoteAttribution}
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* Right Biography & Core Focus Areas */}
        <div className="lg:col-span-7">
          <Reveal delayMs={80}>
            <div className="space-y-5 text-base leading-[1.8] text-[var(--color-charcoal)] sm:text-[1.0625rem]">
              {data.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={140}>
            <div className="mt-12 border-t border-[var(--color-border-light)] pt-9">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-accessible)]">
                {data.focusAreasHeading}
              </h3>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {data.focusAreas.map((area, idx) => (
                  <article
                    key={area.title}
                    className="border border-[var(--color-border-light)] bg-[var(--color-ivory)]/75 p-6 transition-colors hover:border-[var(--color-gold)]"
                  >
                    <span className="font-mono text-[11px] font-medium text-[var(--color-gold-accessible)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h4 className="mt-2 font-serif-display text-xl font-semibold text-[var(--color-navy)]">
                      {area.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-slate)]">
                      {area.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
