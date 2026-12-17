import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sliders, Clock, ArrowRight, MessageCircle, Check } from 'lucide-react';
import { ESTIMATOR_TYPES, ESTIMATOR_FEATURES, WHATSAPP_NUMBER } from '../data/siteData';

export default function ProjectEstimator() {
  const [selectedType, setSelectedType] = useState(ESTIMATOR_TYPES[0]);
  const [selectedFeatures, setSelectedFeatures] = useState(['whatsapp', 'seo']);

  const toggleFeature = (id) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chosenLabels = ESTIMATOR_FEATURES.filter((f) => selectedFeatures.includes(f.id)).map(
    (f) => f.label
  );

  const whatsappBriefUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello SS TechVision, I built a project scope on your website:\nProject Type: ${
      selectedType.label
    }\nSelected Modules: ${chosenLabels.join(', ') || 'Basic Setup'}\nPlease share a custom quotation.`
  )}`;

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5]/10 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
              <Sliders className="h-3.5 w-3.5" />
              Interactive Scope Builder
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Plan Your Project Scope in Seconds
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Choose what you want to build and select the modules you need for an instant timeline estimate.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              1. Select Solution Type
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ESTIMATOR_TYPES.map((type) => {
                const active = selectedType.id === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-[#0D9488] bg-[#0D9488]/10 ring-1 ring-[#0D9488]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-[#0D9488]/50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{type.label}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{type.tierHint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              2. Add Key Capabilities
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {ESTIMATOR_FEATURES.map((feat) => {
                const active = selectedFeatures.includes(feat.id);
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => toggleFeature(feat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                      active
                        ? 'bg-[#0D9488] text-white shadow-sm'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[#0D9488]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    {feat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Summary Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900 p-6 sm:p-7 text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2DD4BF]">
            Your Project Blueprint
          </p>
          <h3 className="mt-2 text-xl font-bold">{selectedType.label}</h3>

          <div className="mt-5 flex items-center gap-3 rounded-xl bg-white/5 p-3.5 border border-white/10">
            <Clock className="h-5 w-5 text-[#2DD4BF] shrink-0" />
            <div>
              <p className="text-xs text-slate-400">Estimated Delivery Window</p>
              <p className="text-sm font-semibold text-white">{selectedType.baseDays}</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Included Modules ({chosenLabels.length})
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-200">
              {chosenLabels.length > 0 ? (
                chosenLabels.map((label) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                    {label}
                  </li>
                ))
              ) : (
                <li className="text-slate-400">Core responsive setup</li>
              )}
            </ul>
          </div>

          <p className="mt-5 border-t border-white/10 pt-4 text-xs text-slate-400 leading-relaxed">
            Pricing: <span className="text-white font-medium">{selectedType.tierHint}</span>. Final quote depends on exact page count, domain, hosting, and API scope.
          </p>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={whatsappBriefUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Send Blueprint on WhatsApp
            </a>
            <Link
              to={`/contact?service=${encodeURIComponent(selectedType.label)}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Get Detailed Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
