import { ArrowUp } from 'lucide-react';
import type { FooterContent, HeroContent, NavItem } from '../types/portfolio';
import { CrestMark } from './ui/CrestMark';

interface FooterProps {
  hero: HeroContent;
  navigation: NavItem[];
  footer: FooterContent;
  emailAddress: string;
  emailLabel: string;
}

export function Footer({
  hero,
  navigation,
  footer,
  emailAddress,
  emailLabel,
}: FooterProps) {
  return (
    <footer className="border-t border-[var(--color-gold)]/30 bg-[var(--color-navy-dark)] text-[var(--color-ivory)]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <CrestMark variant="light" />
              <div>
                <p className="font-serif-display text-xl font-semibold text-[var(--color-white)]">
                  {hero.principalName}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-gold)]">
                  {hero.designation} · {hero.schoolName}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--color-ivory)]/75">
              {footer.statement}
            </p>

            <p className="mt-5 text-xs text-[var(--color-ivory)]/70">
              Correspondence:{' '}
              <a
                href={`mailto:${emailAddress}`}
                className="text-[var(--color-gold)] underline decoration-[var(--color-gold)]/45 underline-offset-4 hover:text-[var(--color-white)]"
              >
                {emailLabel}
              </a>
            </p>
          </div>

          {/* Section Index */}
          <div className="md:col-span-5">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)]">
              Portfolio Index
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[var(--color-ivory)]/80 transition-colors hover:text-[var(--color-gold)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex flex-col items-start md:col-span-2 md:items-end">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-gold)]/45 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ivory)] transition-colors hover:border-[var(--color-gold)] hover:bg-[var(--color-navy)]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[var(--color-gold)]" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--color-ivory)]/12 pt-7 text-xs text-[var(--color-ivory)]/60 sm:flex-row sm:items-center">
          <p>
            © {footer.copyrightYear} {footer.copyrightName}. All rights reserved.
          </p>
          <p>{footer.templateNotice}</p>
        </div>
      </div>
    </footer>
  );
}
