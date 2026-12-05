import type { PhilosophyContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface PhilosophySectionProps {
  data: PhilosophyContent;
}

export function PhilosophySection({ data }: PhilosophySectionProps) {
  return (
    <SectionShell id="philosophy" surface="navy" ariaLabelledBy="philosophy-heading">
      <Reveal>
        <SectionHeader
          id="philosophy-heading"
          index={data.sectionIndex}
          eyebrow={data.eyebrow}
          heading={data.heading}
          dark
          centered
        />
      </Reveal>

      {/* Manifesto Statement */}
      <Reveal delayMs={80}>
        <div className="mx-auto mt-10 max-w-4xl border-y border-[var(--color-gold)]/35 py-9 text-center sm:py-11">
          <p className="font-serif-display text-2xl italic leading-relaxed text-[var(--color-ivory)] sm:text-[1.85rem]">
            {data.visionStatement}
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)]">
            {data.visionContextNote}
          </p>
        </div>
      </Reveal>

      {/* Four Pillars */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.pillars.map((pillar, idx) => (
          <Reveal key={pillar.number} delayMs={100 + idx * 55}>
            <article className="flex h-full flex-col border border-[var(--color-gold)]/25 bg-[var(--color-navy-dark)]/70 p-6 transition-colors hover:border-[var(--color-gold)]/60">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-widest text-[var(--color-gold)]">
                  {pillar.number}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-[var(--color-gold)]/45" />
              </div>

              <h3 className="mt-5 font-serif-display text-2xl font-semibold text-[var(--color-white)]">
                {pillar.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory)]/80">
                {pillar.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
