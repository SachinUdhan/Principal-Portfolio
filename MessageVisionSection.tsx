import type { MessageVisionContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface MessageVisionSectionProps {
  data: MessageVisionContent;
}

export function MessageVisionSection({ data }: MessageVisionSectionProps) {
  return (
    <SectionShell id="vision" surface="navy" ariaLabelledBy="vision-heading">
      <Reveal>
        <SectionHeader
          id="vision-heading"
          index={data.sectionIndex}
          eyebrow={data.eyebrow}
          heading={data.heading}
          dark
          centered
        />
      </Reveal>

      <Reveal delayMs={90}>
        <article className="mx-auto mt-12 max-w-4xl border border-[var(--color-gold)]/40 bg-[var(--color-white)] p-7 text-[var(--color-charcoal)] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.6)] sm:p-12 lg:p-14">
          {/* Editorial top double rule */}
          <div className="border-b border-[var(--color-border-light)] pb-6">
            <p className="font-serif-display text-xl font-semibold italic text-[var(--color-navy)] sm:text-2xl">
              {data.salutation}
            </p>
          </div>

          <div className="mt-8 space-y-6 text-base leading-[1.85] text-[var(--color-charcoal)] sm:text-[1.07rem]">
            {data.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Executive Signature Block */}
          <footer className="mt-10 border-t border-[var(--color-border-light)] pt-8">
            <p className="font-serif-display text-lg italic text-[var(--color-slate)]">
              {data.closingPhrase}
            </p>

            <div className="mt-5 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-serif-display text-2xl font-semibold text-[var(--color-navy)]">
                  {data.signatureName}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-gold-accessible)]">
                  {data.signatureTitle}
                </p>
                <p className="text-xs font-medium text-[var(--color-slate)]">
                  {data.signatureInstitution}
                </p>
              </div>

              {/* Minimal Signature Flourish Placeholder */}
              <div className="flex flex-col items-start sm:items-end">
                <svg
                  viewBox="0 0 180 44"
                  className="h-10 w-44 text-[var(--color-navy)]/75"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 31 C22 10, 32 10, 28 32 C34 22, 46 18, 54 27 C62 20, 74 16, 86 26 C98 18, 118 24, 170 22"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="12"
                    y1="38"
                    x2="165"
                    y2="38"
                    stroke="#B69A63"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                  />
                </svg>
                <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--color-slate)]">
                  {data.signatureSvgCaption}
                </span>
              </div>
            </div>
          </footer>
        </article>
      </Reveal>
    </SectionShell>
  );
}
