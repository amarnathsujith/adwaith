import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import {
  buildMailtoHref,
  ContactFormErrors,
  ContactFormValues,
  validateContactForm,
} from '../utils/contact';
import { ScrollReveal } from './ScrollReveal';

const EMPTY_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [draftHref, setDraftHref] = useState<string | null>(null);

  const handleCopy = async (field: 'email' | 'phone', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (draftHref) {
      setDraftHref(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setDraftHref(null);
      return;
    }

    const href = buildMailtoHref(resumeData.contact.email, values);
    setDraftHref(href);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-cyan-400 mb-2">Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s Connect
          </h2>
          <p className="text-[15px] text-slate-400 mt-3 leading-relaxed">
            Reach out directly for demand generation, inside sales, or marketing analytics opportunities.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct contact cards */}
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-4">
            <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-cyan-500/12 border border-cyan-400/25 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-cyan-300" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Email</p>
                  <a
                    href={`mailto:${resumeData.contact.email}`}
                    className="text-sm font-medium text-white hover:text-cyan-300 transition-colors truncate block"
                  >
                    {resumeData.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', resumeData.contact.email)}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-white/[0.05] hover:bg-cyan-500/15 border border-white/12 hover:border-cyan-400/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-cyan-500/12 border border-cyan-400/25 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-cyan-300" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Phone</p>
                  <a
                    href={resumeData.contact.phoneHref}
                    className="font-mono text-sm font-medium text-white hover:text-cyan-300 transition-colors tabular-nums block"
                  >
                    {resumeData.contact.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', resumeData.contact.phone)}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-white/[0.05] hover:bg-cyan-500/15 border border-white/12 hover:border-cyan-400/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={resumeData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-cyan-400/45 transition-colors group"
            >
              <div className="min-w-0">
                <p className="text-xs text-slate-400">LinkedIn</p>
                <p className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors truncate mt-0.5">
                  {resumeData.contact.linkedinLabel}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-cyan-200 bg-cyan-500/12 border border-cyan-400/30 whitespace-nowrap shrink-0">
                <span>View Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          </ScrollReveal>

          {/* Client-side mailto draft composer */}
          <ScrollReveal delayMs={70} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-[#070d16] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
                />
                {errors.name && (
                  <p role="alert" className="text-xs text-red-300 mt-1.5">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl bg-[#070d16] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
                />
                {errors.email && (
                  <p role="alert" className="text-xs text-red-300 mt-1.5">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="Demand Generation Opportunity"
                className="w-full rounded-xl bg-[#070d16] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
              />
              {errors.subject && (
                <p role="alert" className="text-xs text-red-300 mt-1.5">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Share a quick note about the role or project..."
                className="w-full rounded-xl bg-[#070d16] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/50 transition-colors resize-y"
              />
              {errors.message && (
                <p role="alert" className="text-xs text-red-300 mt-1.5">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="cyan-cta inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Email Draft</span>
              </button>

              <p className="text-xs text-slate-400">
                Opens your default email client via <span className="font-mono text-slate-300">mailto:</span>
              </p>
            </div>

            {draftHref && (
              <div
                role="status"
                className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <p className="text-sm text-cyan-100">
                  Email draft ready for{' '}
                  <span className="font-semibold">{resumeData.contact.email}</span>.
                </p>
                <a
                  href={draftHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-cyan-500/85 hover:bg-cyan-400 transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Email App</span>
                </a>
              </div>
            )}
              </form>
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
