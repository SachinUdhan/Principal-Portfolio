import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavItem } from '../types/portfolio';
import { CrestMark } from './ui/CrestMark';

interface NavbarProps {
  principalName: string;
  schoolName: string;
  items: NavItem[];
}

export function Navbar({ principalName, schoolName, items }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPos = window.scrollY + 130;
      let current = 'hero';
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const primaryLinks = items.filter((item) => item.id !== 'contact');
  const contactItem = items.find((item) => item.id === 'contact');

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[var(--color-border-light)] bg-[var(--color-ivory)]/95 shadow-[0_6px_24px_-18px_rgba(20,36,58,0.35)] backdrop-blur-md'
          : 'border-[var(--color-border-light)]/70 bg-[var(--color-ivory)]/90 backdrop-blur-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[var(--color-navy)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-white)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Identity Lockup */}
        <a
          href="#hero"
          className="group flex min-w-0 items-center gap-3 focus-visible:rounded-sm"
        >
          <CrestMark size="sm" />
          <div className="min-w-0">
            <span className="block truncate font-serif-display text-lg font-semibold leading-tight text-[var(--color-navy)] sm:text-[1.18rem]">
              {principalName}
            </span>
            <span className="block truncate text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-slate)]">
              {schoolName}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-2.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[var(--color-navy)]'
                    : 'text-[var(--color-slate)] hover:text-[var(--color-navy)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2.5 bottom-1 h-[1.5px] bg-[var(--color-gold)] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}

          {contactItem ? (
            <a
              href={`#${contactItem.id}`}
              className="ml-3 inline-flex items-center rounded-sm border border-[var(--color-navy)] bg-[var(--color-navy)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--color-white)] transition-colors hover:bg-[var(--color-navy-dark)]"
            >
              {contactItem.label}
            </a>
          ) : null}
        </nav>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--color-border-light)] bg-[var(--color-white)] text-[var(--color-navy)] transition-colors hover:border-[var(--color-gold)] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[var(--color-border-light)] bg-[var(--color-ivory)] px-5 pb-7 pt-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-2xl">
            <ul className="divide-y divide-[var(--color-border-light)]/70">
              {items.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-[var(--color-navy)]'
                          : 'text-[var(--color-charcoal)] hover:text-[var(--color-navy)]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-[var(--color-gold-accessible)]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[var(--color-gold)]' : 'bg-transparent'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
