import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { ContributionDomain, LeadershipContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface LeadershipSectionProps {
  data: LeadershipContent;
}

export function LeadershipSection({ data }: LeadershipSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<'All' | ContributionDomain>('All');

  const filteredItems =
    selectedDomain === 'All'
      ? data.contributions
      : data.contributions.filter((item) => item.domain === selectedDomain);

  return (
    <SectionShell id="leadership" surface="white" ariaLabelledBy="leadership-heading">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <Reveal>
          <SectionHeader
            id="leadership-heading"
            index={data.sectionIndex}
            eyebrow={data.eyebrow}
            heading={data.heading}
            intro={data.intro}
          />
        </Reveal>
      </div>

      {/* Domain Filter Bar */}
      <Reveal delayMs={60}>
        <div
          role="tablist"
          aria-label="Leadership contribution domains"
          className="mt-10 flex flex-wrap gap-2 border-b border-[var(--color-border-light)] pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomain === 'All'}
            onClick={() => setSelectedDomain('All')}
            className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
              selectedDomain === 'All'
                ? 'bg-[var(--color-navy)] text-[var(--color-white)]'
                : 'border border-[var(--color-border-light)] bg-[var(--color-ivory)] text-[var(--color-charcoal)] hover:border-[var(--color-gold)]'
            }`}
          >
            All Domains
          </button>

          {data.domains.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDomain(domain)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'bg-[var(--color-navy)] text-[var(--color-white)]'
                    : 'border border-[var(--color-border-light)] bg-[var(--color-ivory)] text-[var(--color-charcoal)] hover:border-[var(--color-gold)]'
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Contribution Cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between border border-[var(--color-border-light)] bg-[var(--color-ivory)]/60 p-7 transition-colors hover:border-[var(--color-gold)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-gold-accessible)]">
                  {item.domain}
                </span>
                <span className="font-mono text-xs text-[var(--color-slate)]">
                  {item.context}
                </span>
              </div>

              <h3 className="mt-3 font-serif-display text-2xl font-semibold leading-snug text-[var(--color-navy)]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--color-charcoal)]">
                {item.description}
              </p>
            </div>

            <div className="mt-6 flex items-start gap-2.5 border-t border-[var(--color-border-light)] pt-4 text-xs font-medium text-[var(--color-navy)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-gold-accessible)]" />
              <span>{item.outcomePlaceholder}</span>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
