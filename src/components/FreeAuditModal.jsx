import { useState } from 'react';
import { X, Sparkles, CheckCircle2, MessageCircle, AlertCircle, Loader2 } from 'lucide-react';
import { submitAudit } from '../api/client';
import { WHATSAPP_NUMBER } from '../data/siteData';

const AUDIT_GOALS = [
  'Speed & Performance',
  'Mobile Responsiveness',
  'UI/UX Modernization',
  'Technical SEO & Leads',
];

export default function FreeAuditModal({ open, onClose }) {
  const [siteUrl, setSiteUrl] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedGoals, setSelectedGoals] = useState(['Speed & Performance', 'UI/UX Modernization']);
  const [error, setError] = useState('');
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const toggleGoal = (goal) => {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const whatsappAuditUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello SS TechVision, I would like a Free Website & Tech Audit.\nBusiness: ${businessName}\nCurrent URL: ${
      siteUrl || 'New Website Needed'
    }\nPhone: ${phone}\nFocus Areas: ${selectedGoals.join(', ') || 'General Audit'}`
  )}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!businessName.trim() || !phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setError('Please enter your business name and a valid phone/WhatsApp number.');
      return;
    }

    setError('');
    setApiError('');
    setLoading(true);

    try {
      await submitAudit({
        businessName: businessName.trim(),
        websiteUrl: siteUrl.trim(),
        phone: phone.trim(),
        focusAreas: selectedGoals,
      });
      setSubmitted(true);
    } catch (err) {
      setApiError(
        err?.response?.data?.error ||
          'Could not reach the server right now. Click below to send your audit request via WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
    >
      <div className="surface-card relative w-full max-w-lg rounded-2xl p-6 sm:p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close audit modal"
          className="absolute right-4 top-4 rounded-lg p-2 text-[var(--text-muted)] hover:bg-slate-500/10 hover:text-[var(--text-primary)]"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#0D9488]" />
            <h3 id="audit-modal-title" className="text-2xl font-bold text-[var(--text-primary)]">
              Audit Request Saved!
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              We&apos;ve logged your request for {businessName}. You can also send a copy directly on WhatsApp for priority review.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={whatsappAuditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-slate-950 hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" />
                Send Copy on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setBusinessName('');
                  setSiteUrl('');
                  setPhone('');
                  onClose();
                }}
                className="rounded-xl border border-[var(--border-subtle)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-3 py-1 text-xs font-semibold text-[#0D9488]">
              <Sparkles className="h-3.5 w-3.5" />
              Free Technical &amp; UX Review
            </div>
            <h3 id="audit-modal-title" className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              Get a Free Website &amp; Tech Audit
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Share your current website (or business name if starting fresh) and receive actionable recommendations.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {apiError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500 space-y-2">
                  <p className="flex items-start gap-1.5">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{apiError}</span>
                  </p>
                  <a
                    href={whatsappAuditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 font-semibold text-slate-950"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Send Audit Request via WhatsApp
                  </a>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  Business Name *
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., Apex Traders / Clinic"
                  className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    Website URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={siteUrl}
                    onChange={(e) => setSiteUrl(e.target.value)}
                    placeholder="https://yoursite.com"
                    className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  Audit Focus
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {AUDIT_GOALS.map((goal) => {
                    const active = selectedGoals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => toggleGoal(goal)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'bg-[#0D9488] text-white'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[#0D9488]'
                        }`}
                      >
                        {goal}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#4F46E5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0D9488]/20 transition hover:opacity-95 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Request Free Audit'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
