import { Award } from 'lucide-react';
import type { AchievementsContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface AchievementsSectionProps {
  data: AchievementsContent;
}

export function AchievementsSection({ data }: AchievementsSectionProps) {
  return (
    <SectionShell id="achievements" surface="ivory" ariaLabelledBy="achievements-heading">
      <Reveal>
        <SectionHeader
          id="achievements-heading"
          index={data.sectionIndex}
          eyebrow={data.eyebrow}
          heading={data.heading}
          intro={data.intro}
        />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((item, idx) => (
          <Reveal key={item.id} delayMs={idx * 45}>
            <article className="group flex h-full flex-col justify-between border border-[var(--color-border-light)] bg-[var(--color-white)] p-7 transition-all duration-300 hover:border-[var(--color-gold)] hover:shadow-[0_16px_38px_-28px_rgba(20,36,58,0.35)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-gold-accessible)]">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs font-medium text-[var(--color-slate)]">
                    {item.year}
                  </span>
                </div>

                <div className="mt-4 h-px w-10 bg-[var(--color-gold)]/70 transition-all duration-300 group-hover:w-16" />

                <h3 className="mt-4 font-serif-display text-xl font-semibold leading-snug text-[var(--color-navy)] sm:text-[1.35rem]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-slate)]">
                  {item.awardingBody}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--color-charcoal)]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[var(--color-border-light)] pt-4 text-[11px] font-medium text-[var(--color-slate)]">
                <Award className="h-3.5 w-3.5 text-[var(--color-gold-accessible)]" />
                <span>Verified Citation Slot</span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delayMs={120}>
        <p className="mt-8 border-l-2 border-[var(--color-gold)] bg-[var(--color-white)] px-5 py-3.5 text-xs leading-relaxed text-[var(--color-slate)]">
          {data.commendationNote}
        </p>
      </Reveal>
    </SectionShell>
  );
}
