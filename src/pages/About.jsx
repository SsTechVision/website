import { Link } from 'react-router-dom';
import { Target, Eye, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { WHY_CHOOSE_US } from '../data/siteData';

export default function About() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about SS TechVision — our vision, mission, engineering approach, and why startups and businesses trust us."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
            About SS TechVision
          </p>
          <h1 className="mt-2 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Turning Vision Into Technology.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            SS TechVision is a Digital &amp; Technology Solutions company dedicated to helping
            startups, local businesses, entrepreneurs, and established enterprises build a
            powerful digital presence. We combine clean UI/UX design with reliable full-stack
            engineering to deliver solutions that are fast, accessible, and built to convert.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="surface-card rounded-2xl p-7">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D9488]/15 text-[#0D9488]">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[var(--text-primary)]">Our Vision</h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              To make modern, high-quality web and software technology accessible and
              affordable for every ambitious business in India and across the globe.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F46E5]/15 text-[#4F46E5]">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[var(--text-primary)]">Our Mission</h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              To deliver transparent, scalable, and user-centered digital products—from ₹500
              starter business websites to custom full-stack applications—backed by dependable
              support.
            </p>
          </div>
        </div>

        {/* Our Approach & Team */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Our Approach</h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              We don&apos;t believe in bloated templates or confusing jargon. Every project
              starts with understanding your business goals, designing an intuitive experience,
              and writing clean, maintainable code.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0" />
                <span>Clear scope and honest pricing before development begins</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0" />
                <span>Mobile-first responsive layouts tested across devices</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0" />
                <span>Direct communication via WhatsApp and phone</span>
              </li>
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D9488]/15 text-[#0D9488]">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[var(--text-primary)]">Our Team</h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              SS TechVision is powered by passionate UI/UX designers, frontend engineers, and
              full-stack developers who care deeply about craft, performance, and client
              success. We work closely with you from initial idea to launch and beyond.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] hover:underline"
            >
              Work With Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Why Choose Us Summary */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">
            Why Choose SS TechVision
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="surface-card rounded-xl p-5">
                <h3 className="font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
