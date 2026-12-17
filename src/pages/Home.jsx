import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  Layers,
  Zap,
  Shield,
  SearchCheck,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ServiceIcon from '../components/ServiceIcon';
import ProjectEstimator from '../components/ProjectEstimator';
import FaqAccordion from '../components/FaqAccordion';
import {
  SERVICES,
  PACKAGES,
  INDUSTRIES,
  PROCESS_STEPS,
  WHY_CHOOSE_US,
  WHATSAPP_URL,
} from '../data/siteData';

export default function Home({ onOpenAudit }) {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <>
      <SeoHead
        title="Home"
        description="SS TechVision — Turning Vision Into Technology. Modern websites, web apps, mobile apps, and custom software. Business websites starting at ₹500."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden studio-grid">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#0D9488]/15 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-24 right-1/5 h-80 w-80 rounded-full bg-[#4F46E5]/15 blur-[120px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-4 py-1.5 text-xs font-semibold text-[#0D9488]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>SS TechVision • Turning Vision Into Technology.</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl leading-[1.12]">
                Turning Your Ideas Into{' '}
                <span className="gradient-text-brand">Powerful Digital Solutions.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                We help startups, local businesses, entrepreneurs, and established companies
                across India and worldwide launch high-converting websites, web apps, mobile
                applications, and custom software.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0D9488]/25 transition hover:opacity-95"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[#0D9488]"
                >
                  Get a Free Consultation
                </Link>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488]/10 px-5 py-3.5 text-sm font-semibold text-[#0D9488] transition hover:bg-[#0D9488]/20"
                >
                  <SearchCheck className="h-4 w-4" />
                  Free Site Audit
                </button>
              </div>
            </div>

            {/* Right ₹500 Launch Offer Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="surface-card rounded-3xl p-6 sm:p-7 relative overflow-hidden animate-float-slow">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#0D9488]/15 blur-2xl" />
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                    Special Launch Offer
                  </span>
                  <Zap className="h-5 w-5 text-[#0D9488]" />
                </div>

                <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
                  Get Your Business Website Starting at Just{' '}
                  <span className="text-[#0D9488]">₹500!</span>
                </h2>

                <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0" />
                    <span>Affordable website solutions</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0" />
                    <span>Modern and professional design</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0" />
                    <span>Mobile-responsive layouts</span>
                  </li>
                </ul>

                <p className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
                  *₹500 is a starting price for a basic package. Final pricing depends on
                  features, pages, domain, hosting, and project requirements.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/contact?service=Website+Development"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
                  >
                    Get Custom Quote
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 px-4 py-2.5 text-sm font-semibold text-[#15803D] dark:text-[#4ADE80] transition hover:bg-[#25D366]/25"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Mini Tech Pillars */}
              <div className="grid grid-cols-3 gap-3">
                <div className="surface-card rounded-xl p-3.5 text-center">
                  <Layers className="mx-auto h-5 w-5 text-[#0D9488]" />
                  <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    Clean UI/UX
                  </p>
                </div>
                <div className="surface-card rounded-xl p-3.5 text-center">
                  <Zap className="mx-auto h-5 w-5 text-[#4F46E5]" />
                  <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    Fast &amp; SEO
                  </p>
                </div>
                <div className="surface-card rounded-xl p-3.5 text-center">
                  <Shield className="mx-auto h-5 w-5 text-[#0D9488]" />
                  <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    Reliable Code
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
              What We Build
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Comprehensive Digital Services
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] hover:underline"
          >
            View All 10 Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <div
              key={service.id}
              className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488]/15 to-[#4F46E5]/15 border border-[#0D9488]/25 text-[#0D9488]">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] hover:underline"
                >
                  {service.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Scope & Timeline Estimator */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <ProjectEstimator />
      </section>

      {/* Transparent Packages (Reference-Inspired) */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
              Flexible Solutions
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Packages Built for Every Stage
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              Clear starting options with honest scope. Contact us for an exact custom quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`surface-card rounded-3xl p-7 flex flex-col justify-between ${
                  pkg.highlighted
                    ? 'ring-2 ring-[#0D9488] shadow-xl shadow-[#0D9488]/10'
                    : ''
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      pkg.highlighted
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-[#0D9488]/10 text-[#0D9488]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-xl font-extrabold text-[#0D9488]">{pkg.priceLabel}</p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{pkg.subtitle}</p>

                  <ul className="mt-6 space-y-2.5 text-sm text-[var(--text-secondary)]">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] space-y-4">
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {pkg.disclaimer}
                  </p>
                  <Link
                    to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                      pkg.highlighted
                        ? 'bg-gradient-to-r from-[#0D9488] to-[#4F46E5] text-white shadow-md'
                        : 'border border-[#0D9488]/40 text-[#0D9488] hover:bg-[#0D9488]/10'
                    }`}
                  >
                    {pkg.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Empower */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5]">
            Who We Serve
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Industries &amp; Businesses We Empower
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <div key={ind.name} className="surface-card surface-card-hover rounded-2xl p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4F46E5]/10 text-[#4F46E5]">
                <ServiceIcon name={ind.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">{ind.name}</h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                {ind.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us & Our Process */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
              Why SS TechVision
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Built for Trust, Speed &amp; Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="surface-card rounded-2xl p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0D9488]">
                  <ServiceIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5]">
                How We Work
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                Our 6-Step Development Process
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="surface-card rounded-2xl p-6">
                  <span className="text-3xl font-extrabold text-[#0D9488]/35">{item.step}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
            Common Questions
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion />
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 p-8 sm:p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#0D9488]/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-[#4F46E5]/25 blur-3xl" />

          <h2 className="relative text-2xl sm:text-3xl font-bold">
            Ready to Launch Your Digital Project?
          </h2>
          <p className="relative mt-3 max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Claim a Free Website &amp; Tech Audit, start with our ₹500 basic website package, or
            discuss custom software tailored to your business.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95"
            >
              Request Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
