import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, SearchCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ServiceIcon from '../components/ServiceIcon';
import { SERVICES } from '../data/siteData';

export default function Services({ onOpenAudit }) {
  return (
    <>
      <SeoHead
        title="Services"
        description="Explore SS TechVision's 10 digital & technology services: Website Development, Web Apps, Mobile Apps, E-Commerce, Custom Software, UI/UX, APIs, Databases, Maintenance & Digital Solutions."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
              Our Services
            </p>
            <h1 className="mt-2 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
              End-to-End Technology Solutions
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              From ₹500 starter business websites to full-stack custom software and mobile
              applications, every solution is engineered for speed, security, and conversion.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAudit}
            className="self-start lg:self-auto inline-flex items-center gap-2 rounded-xl border border-[#0D9488]/40 bg-[#0D9488]/10 px-5 py-3 text-sm font-semibold text-[#0D9488] transition hover:bg-[#0D9488]/20"
          >
            <SearchCheck className="h-4 w-4" />
            Request Free Site Audit
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="surface-card surface-card-hover rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488]/15 to-[#4F46E5]/15 border border-[#0D9488]/25 text-[#0D9488]">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>

                <h2 className="mt-5 text-2xl font-bold text-[var(--text-primary)]">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {service.shortDesc}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[var(--text-secondary)]">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-[#0D9488]/10 border border-[#0D9488]/20 px-2.5 py-1 text-xs font-medium text-[#0D9488]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-subtle)]">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
                >
                  {service.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
