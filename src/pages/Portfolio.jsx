import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Code2, ArrowRight, Info } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { PORTFOLIO_ITEMS } from '../data/siteData';

const CATEGORIES = ['All', 'Website', 'Web App', 'E-Commerce', 'Custom Software'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Portfolio"
        description="Explore SS TechVision's demonstration concepts across websites, web applications, e-commerce storefronts, and custom software."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
            Portfolio &amp; Capabilities
          </p>
          <h1 className="mt-2 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Solution Demonstrations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Explore our architectural capabilities and UI/UX standards. Each card below is
            clearly marked as a demonstration concept showcasing what we can build for your
            business.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter portfolio">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                activeCategory === category
                  ? 'bg-[#0D9488] text-white shadow-md shadow-[#0D9488]/20'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[#0D9488] hover:text-[var(--text-primary)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  className={`h-44 bg-gradient-to-br ${item.accent} p-6 flex flex-col justify-between relative`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-slate-950/70 backdrop-blur px-3 py-1 text-xs font-semibold text-white">
                      {item.category}
                    </span>
                    {item.isDemo && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur px-3 py-1 text-xs font-semibold text-white">
                        <Info className="h-3.5 w-3.5" />
                        Demonstration Concept
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-white drop-shadow-sm">{item.title}</h2>
                </div>

                <div className="p-6">
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-[#0D9488]/10 border border-[#0D9488]/20 px-2.5 py-1 text-xs font-medium text-[#0D9488]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-3">
                  {item.demoUrl ? (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline"
                    >
                      Live Demo <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : null}
                  {item.githubUrl ? (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      GitHub <Code2 className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(item.category)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline"
                >
                  Request Similar Build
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
