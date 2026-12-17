import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  Sparkles,
  Sun,
  Moon,
  SearchCheck,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../data/siteData';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenAudit }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {/* Top Announcement / Support Strip */}
      <div className="bg-slate-900 text-slate-200 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 truncate">
            <Sparkles className="h-3.5 w-3.5 text-[#2DD4BF] shrink-0" />
            <span className="truncate">
              Launch Offer: Business Websites Starting at <strong className="text-[#2DD4BF]">₹500</strong> (Basic Package)
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href="tel:+917522957617"
              className="inline-flex items-center gap-1.5 hover:text-[#2DD4BF] transition-colors"
            >
              <Phone className="h-3 w-3" />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#4ADE80] hover:underline"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="glass-bar">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" onClick={() => setMobileOpen(false)} aria-label="SS TechVision Home">
            <BrandLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#0D9488] bg-[#0D9488]/10 font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-slate-500/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 text-[var(--text-secondary)] transition hover:border-[#0D9488] hover:text-[#0D9488]"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenAudit}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0D9488]/40 bg-[#0D9488]/10 px-3.5 py-2.5 text-sm font-semibold text-[#0D9488] transition hover:bg-[#0D9488]/15"
            >
              <SearchCheck className="h-4 w-4" />
              Free Site Audit
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0D9488]/20 transition hover:opacity-95"
            >
              Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)]"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-[var(--text-primary)] hover:bg-slate-500/10"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pb-5 pt-3">
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#0D9488] bg-[#0D9488]/10 font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-slate-500/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAudit();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#0D9488]/40 bg-[#0D9488]/10 px-4 py-3 text-sm font-semibold text-[#0D9488]"
              >
                <SearchCheck className="h-4 w-4" />
                Get Free Site Audit
              </button>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#4F46E5] px-4 py-3 text-sm font-semibold text-white"
              >
                Get a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
