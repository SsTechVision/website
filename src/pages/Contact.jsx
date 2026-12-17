import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { submitInquiry } from '../api/client';
import {
  BUSINESS_EMAIL,
  SERVICES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from '../data/siteData';

const BUDGET_OPTIONS = [
  'Starter Website (Starting ₹500)',
  '₹1,500 – ₹5,000',
  '₹5,000 – ₹15,000',
  '₹15,000 – ₹50,000',
  '₹50,000+ / Custom Enterprise',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    budget: '',
    description: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!formData.service) nextErrors.service = 'Please select a service.';
    if (!formData.budget) nextErrors.budget = 'Please select an estimated budget.';
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      nextErrors.description = 'Please describe your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setApiError('');

    try {
      await submitInquiry(formData);
      setStatus('success');
    } catch (err) {
      const serverMessage =
        err?.response?.data?.error ||
        'Could not reach the backend server right now. You can send your inquiry directly via WhatsApp or Email below.';
      setApiError(serverMessage);
      setStatus('error');
    }
  };

  const whatsappPrefillUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello SS TechVision, I am ${formData.name || 'a prospective client'}.\nService: ${
      formData.service || 'General Inquiry'
    }\nBudget: ${formData.budget || 'Not specified'}\nDetails: ${
      formData.description || 'Please share more details.'
    }`
  )}`;

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Contact SS TechVision for a free consultation or custom quotation. Call or WhatsApp +91 7522957617 or email contact.sstechvision@gmail.com."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
            Contact Us
          </p>
          <h1 className="mt-2 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Let&apos;s Build Something Great Together
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Share your requirements below for a free consultation and custom quotation, or
            message us directly on WhatsApp or email.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="surface-card rounded-2xl p-6 space-y-5">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Direct Contact</h2>

              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-[#0D9488]/15 p-2.5 text-[#0D9488]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Phone / WhatsApp</p>
                  <a
                    href="tel:+917522957617"
                    className="text-sm font-semibold text-[var(--text-primary)] hover:text-[#0D9488]"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-[#4F46E5]/15 p-2.5 text-[#4F46E5]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Official Email</p>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="text-sm font-semibold text-[var(--text-primary)] hover:text-[#0D9488] break-all"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-[#25D366]/15 p-2.5 text-[#15803D] dark:text-[#4ADE80]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Instant Chat</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80] hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                ₹500 Starter Website Offer
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                ₹500 is our starting price for a basic package. Final pricing depends on
                features, pages, domain, hosting, and project requirements.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              {status === 'success' ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#0D9488]" />
                  <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                    Inquiry Submitted Successfully!
                  </h2>
                  <p className="max-w-md mx-auto text-sm text-[var(--text-secondary)]">
                    Thank you, {formData.name}. Your project details have been saved. For an
                    even faster response, you can also send a copy via WhatsApp.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-slate-950 hover:opacity-95"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Copy on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          service: '',
                          budget: '',
                          description: '',
                        });
                      }}
                      className="rounded-xl border border-[var(--border-subtle)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] hover:bg-slate-500/10"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {apiError && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400 space-y-3">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{apiError}</span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={whatsappPrefillUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-slate-950"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Send via WhatsApp Instead
                        </a>
                        <a
                          href={`mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
                            `Project Inquiry: ${formData.service || 'SS TechVision'}`
                          )}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Email Us Directly
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[var(--text-primary)]"
                      >
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[#0D9488] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[var(--text-primary)]"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[#0D9488] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[var(--text-primary)]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[#0D9488] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-medium text-[var(--text-primary)]"
                      >
                        Service Required *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#0D9488] focus:outline-none"
                      >
                        <option value="">Select a service</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Starter Business Website">Starter Business Website</option>
                        <option value="Multi-Page Company Website">
                          Multi-Page Company Website
                        </option>
                        <option value="E-Commerce Storefront">E-Commerce Storefront</option>
                        <option value="Custom Web App / Software">
                          Custom Web App / Software
                        </option>
                      </select>
                      {errors.service && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Budget *
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#0D9488] focus:outline-none"
                    >
                      <option value="">Select estimated budget</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    {errors.budget && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.budget}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Tell us about your business, goals, and key features..."
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[#0D9488] focus:outline-none"
                    />
                    {errors.description && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.description}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#4F46E5] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0D9488]/20 transition hover:opacity-95 disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Project Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
