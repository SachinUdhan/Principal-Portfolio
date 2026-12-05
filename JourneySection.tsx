import { MapPin } from 'lucide-react';
import type { JourneyContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface JourneySectionProps {
  data: JourneyContent;
}

export function JourneySection({ data }: JourneySectionProps) {
  return (
    <SectionShell id="journey" surface="white" ariaLabelledBy="journey-heading">
      <Reveal>
        <SectionHeader
          id="journey-heading"
          index={data.sectionIndex}
          eyebrow={data.eyebrow}
          heading={data.heading}
          intro={data.intro}
        />
      </Reveal>

      <div className="relative mt-14">
        {/* Vertical timeline axis */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[7px] top-2 w-px bg-[var(--color-border-light)] md:left-[220px]"
        />

        <ol className="space-y-10">
          {data.milestones.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 65}>
              <li className="relative grid gap-4 pl-8 md:grid-cols-[220px_1fr] md:gap-10 md:pl-0">
                {/* Period Column (Left on Desktop) */}
                <div className="md:pr-8 md:text-right">
                  <span
                    className={`inline-block font-mono text-xs font-semibold tracking-wider ${
                      item.isCurrent
                        ? 'text-[var(--color-gold-accessible)]'
                        : 'text-[var(--color-slate)]'
                    }`}
                  >
                    {item.period}
                  </span>
                  {item.isCurrent ? (
                    <span className="mt-1.5 hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-navy)] md:block">
                      Current Appointment
                    </span>
                  ) : null}
                </div>

                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border md:left-[213px] ${
                    item.isCurrent
                      ? 'border-[var(--color-gold)] bg-[var(--color-navy)]'
                      : 'border-[var(--color-gold)] bg-[var(--color-white)]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.isCurrent ? 'bg-[var(--color-gold)]' : 'bg-[var(--color-navy)]/45'
                    }`}
                  />
                </span>

                {/* Milestone Card */}
                <article
                  className={`border p-6 sm:p-7 ${
                    item.isCurrent
                      ? 'border-[var(--color-gold)]/70 bg-[var(--color-ivory)]/80'
                      : 'border-[var(--color-border-light)] bg-[var(--color-white)]'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif-display text-2xl font-semibold text-[var(--color-navy)]">
                      {item.role}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-slate)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--color-gold-accessible)]" />
                      {item.location}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-semibold text-[var(--color-gold-accessible)]">
                    {item.institution}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-charcoal)] sm:text-[0.95rem]">
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 ? (
                    <ul className="mt-5 space-y-2 border-t border-[var(--color-border-light)] pt-4">
                      {item.highlights.map((highlight, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-slate)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--color-gold)]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}
