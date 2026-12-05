import { useState, type FormEvent } from 'react';
import {
  Building2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import type { ContactContent } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeader, SectionShell } from './ui/SectionShell';

interface ContactSectionProps {
  data: ContactContent;
}

interface FormState {
  senderName: string;
  organization: string;
  senderEmail: string;
  purpose: string;
  message: string;
}

export function ContactSection({ data }: ContactSectionProps) {
  const { details } = data;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    senderName: '',
    organization: '',
    senderEmail: '',
    purpose: data.inquiryPurposes[0] ?? 'General Executive Inquiry',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(details.professionalEmailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[${form.purpose}] Correspondence from ${form.senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.senderName}\nOrganization: ${form.organization || 'Not specified'}\nEmail: ${form.senderEmail}\nPurpose: ${form.purpose}\n\nMessage:\n${form.message}`
    );
    return `mailto:${details.professionalEmailAddress}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.senderName.trim() || !form.senderEmail.trim() || !form.message.trim()) {
      setErrorMsg('Please complete your name, email address, and message before proceeding.');
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  return (
    <SectionShell id="contact" surface="white" ariaLabelledBy="contact-heading">
      <Reveal>
        <SectionHeader
          id="contact-heading"
          index={data.sectionIndex}
          eyebrow={data.eyebrow}
          heading={data.heading}
          intro={data.intro}
        />
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Direct Correspondence Information */}
        <div className="lg:col-span-5">
          <Reveal delayMs={60}>
            <div className="border border-[var(--color-border-light)] bg-[var(--color-ivory)] p-7 sm:p-8">
              <h3 className="font-serif-display text-2xl font-semibold text-[var(--color-navy)]">
                Office & Direct Channels
              </h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--color-gold-accessible)]" />
                  <div className="min-w-0 flex-1">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-slate)]">
                      Electronic Mail
                    </dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${details.professionalEmailAddress}`}
                        className="break-all font-medium text-[var(--color-navy)] underline decoration-[var(--color-gold)]/60 underline-offset-4 hover:decoration-[var(--color-navy)]"
                      >
                        {details.professionalEmail}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 rounded-sm border border-[var(--color-border-light)] bg-[var(--color-white)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-charcoal)] hover:border-[var(--color-gold)]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 text-[var(--color-gold-accessible)]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--color-gold-accessible)]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-slate)]">
                      Office Telephone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${details.officePhoneHref}`}
                        className="font-medium text-[var(--color-navy)] hover:underline"
                      >
                        {details.officePhone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Building2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--color-gold-accessible)]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-slate)]">
                      Institution
                    </dt>
                    <dd className="mt-1 font-medium text-[var(--color-navy)]">
                      {details.schoolName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--color-gold-accessible)]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-slate)]">
                      Location
                    </dt>
                    <dd className="mt-1 text-[var(--color-charcoal)]">
                      {details.schoolLocation}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--color-gold-accessible)]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-slate)]">
                      Consultation Hours
                    </dt>
                    <dd className="mt-1 text-[var(--color-charcoal)]">{details.officeHours}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 space-y-2.5 border-t border-[var(--color-border-light)] pt-6">
                <a
                  href={details.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[var(--color-border-light)] bg-[var(--color-white)] px-4 py-3 text-xs font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-gold)]"
                >
                  <span className="truncate">{details.linkedInLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-accessible)]" />
                </a>

                {details.academicProfileUrl && details.academicProfileLabel ? (
                  <a
                    href={details.academicProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[var(--color-border-light)] bg-[var(--color-white)] px-4 py-3 text-xs font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-gold)]"
                  >
                    <span className="truncate">{details.academicProfileLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-accessible)]" />
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Correspondence Inquiry Form */}
        <div className="lg:col-span-7">
          <Reveal delayMs={110}>
            <div className="border border-[var(--color-border-light)] bg-[var(--color-white)] p-7 sm:p-9">
              {submitted ? (
                <div className="space-y-5 py-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[var(--color-ivory)] text-[var(--color-navy)]">
                    <Check className="h-5 w-5 text-[var(--color-gold-accessible)]" />
                  </div>
                  <h3 className="font-serif-display text-2xl font-semibold text-[var(--color-navy)]">
                    Correspondence Prepared
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-charcoal)]">
                    Thank you, <strong>{form.senderName}</strong>. Your inquiry regarding{' '}
                    <strong>{form.purpose}</strong> is ready to send via your email client, or you
                    may revise your note below.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-navy)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-white)] hover:bg-[var(--color-navy-dark)]"
                    >
                      <Mail className="h-4 w-4 text-[var(--color-gold)]" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-sm border border-[var(--color-border-light)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-navy)] hover:border-[var(--color-gold)]"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="senderName"
                        className="block text-xs font-semibold uppercase tracking-[0.13em] text-[var(--color-navy)]"
                      >
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="senderName"
                        name="senderName"
                        type="text"
                        required
                        value={form.senderName}
                        onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-sm border border-[var(--color-border-light)] bg-[var(--color-ivory)]/45 px-3.5 py-2.5 text-sm text-[var(--color-navy)] placeholder:text-[var(--color-slate)]/70 focus:border-[var(--color-gold)] focus:bg-[var(--color-white)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-semibold uppercase tracking-[0.13em] text-[var(--color-navy)]"
                      >
                        Institution / Affiliation
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="School, Board, or Organization"
                        className="mt-2 w-full rounded-sm border border-[var(--color-border-light)] bg-[var(--color-ivory)]/45 px-3.5 py-2.5 text-sm text-[var(--color-navy)] placeholder:text-[var(--color-slate)]/70 focus:border-[var(--color-gold)] focus:bg-[var(--color-white)]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="senderEmail"
                        className="block text-xs font-semibold uppercase tracking-[0.13em] text-[var(--color-navy)]"
                      >
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="senderEmail"
                        name="senderEmail"
                        type="email"
                        required
                        value={form.senderEmail}
                        onChange={(e) => setForm({ ...form, senderEmail: e.target.value })}
                        placeholder="name@organization.org"
                        className="mt-2 w-full rounded-sm border border-[var(--color-border-light)] bg-[var(--color-ivory)]/45 px-3.5 py-2.5 text-sm text-[var(--color-navy)] placeholder:text-[var(--color-slate)]/70 focus:border-[var(--color-gold)] focus:bg-[var(--color-white)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="purpose"
                        className="block text-xs font-semibold uppercase tracking-[0.13em] text-[var(--color-navy)]"
                      >
                        Subject of Inquiry
                      </label>
                      <select
                        id="purpose"
                        name="purpose"
                        value={form.purpose}
                        onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                        className="mt-2 w-full rounded-sm border border-[var(--color-border-light)] bg-[var(--color-ivory)]/45 px-3.5 py-2.5 text-sm text-[var(--color-navy)] focus:border-[var(--color-gold)] focus:bg-[var(--color-white)]"
                      >
                        {data.inquiryPurposes.map((purpose) => (
                          <option key={purpose} value={purpose}>
                            {purpose}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-[0.13em] text-[var(--color-navy)]"
                    >
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your correspondence or appointment request..."
                      className="mt-2 w-full rounded-sm border border-[var(--color-border-light)] bg-[var(--color-ivory)]/45 px-3.5 py-2.5 text-sm text-[var(--color-navy)] placeholder:text-[var(--color-slate)]/70 focus:border-[var(--color-gold)] focus:bg-[var(--color-white)]"
                    />
                  </div>

                  {errorMsg ? (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {errorMsg}
                    </p>
                  ) : null}

                  <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="max-w-sm text-xs leading-relaxed text-[var(--color-slate)]">
                      {data.formNote}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-[var(--color-navy)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-white)] transition-colors hover:bg-[var(--color-navy-dark)]"
                    >
                      <Send className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                      <span>Prepare Correspondence</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
