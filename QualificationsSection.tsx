import { BookOpen, GraduationCap } from 'lucide-react';
import type { QualificationsContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface QualificationsSectionProps {
  data: QualificationsContent;
}

export function QualificationsSection({ data }: QualificationsSectionProps) {
  return (
    <SectionShell id="qualifications" surface="ivory" ariaLabelledBy="qualifications-heading">
      <Reveal>
        <SectionHeader
          id="qualifications-heading"
          index={data.sectionIndex}
          eyebrow={data.eyebrow}
          heading={data.heading}
          intro={data.intro}
        />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {data.qualifications.map((item, idx) => (
          <Reveal key={item.id} delayMs={idx * 60}>
            <article className="flex h-full flex-col justify-between border border-[var(--color-border-light)] border-t-2 border-t-[var(--color-gold)] bg-[var(--color-white)] p-7 shadow-[0_12px_32px_-26px_rgba(20,36,58,0.28)]">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[var(--color-ivory)] text-[var(--color-navy)]">
                    <GraduationCap className="h-4.5 w-4.5 text-[var(--color-gold-accessible)]" />
                  </span>
                  <span className="border border-[var(--color-border-light)] bg-[var(--color-ivory)] px-3 py-1 font-mono text-xs font-medium text-[var(--color-navy)]">
                    {item.yearOrPeriod}
                  </span>
                </div>

                <h3 className="mt-5 font-serif-display text-2xl font-semibold leading-snug text-[var(--color-navy)]">
                  {item.degree}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[var(--color-gold-accessible)]">
                  {item.fieldOfStudy}
                </p>

                <p className="mt-3 text-sm font-medium text-[var(--color-charcoal)]">
                  {item.institution}
                </p>
              </div>

              <p className="mt-5 border-t border-[var(--color-border-light)] pt-4 text-sm leading-relaxed text-[var(--color-slate)]">
                {item.distinctionOrFocus}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Continuing Executive Education */}
      <Reveal delayMs={150}>
        <div className="mt-10 border border-[var(--color-border-light)] bg-[var(--color-white)] p-7 sm:p-8">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-accessible)]">
            <BookOpen className="h-4 w-4" />
            <h3>{data.continuingEducationHeading}</h3>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {data.continuingEducation.map((cert) => (
              <div
                key={cert.title}
                className="border-l border-[var(--color-gold)]/70 pl-4"
              >
                <p className="font-serif-display text-lg font-semibold leading-snug text-[var(--color-navy)]">
                  {cert.title}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[var(--color-slate)]">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
