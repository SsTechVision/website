import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';
import {
  WhatsAppIcon,
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
} from './SocialIcons';
import { BUSINESS_EMAIL, SOCIAL_LINKS, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo showTagline size="md" lightText />
            <p className="text-sm leading-relaxed text-slate-400">
              Digital &amp; Technology Solutions for startups, entrepreneurs, and growing
              businesses across India and worldwide.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp SS TechVision"
                title="WhatsApp"
                className="rounded-lg bg-white/5 p-2.5 text-slate-400 transition hover:bg-[#25D366]/20 hover:text-[#25D366]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SS TechVision GitHub"
                title="GitHub"
                className="rounded-lg bg-white/5 p-2.5 text-slate-400 transition hover:bg-white/15 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SS TechVision LinkedIn"
                title="LinkedIn"
                className="rounded-lg bg-white/5 p-2.5 text-slate-400 transition hover:bg-[#0A66C2]/25 hover:text-[#38BDF8]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SS TechVision Instagram"
                title="Instagram"
                className="rounded-lg bg-white/5 p-2.5 text-slate-400 transition hover:bg-[#E4405F]/20 hover:text-[#F472B6]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#2DD4BF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#2DD4BF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#2DD4BF] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#2DD4BF] transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#2DD4BF] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="hover:text-[#2DD4BF] transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#2DD4BF] transition-colors">
                  Web &amp; Mobile Applications
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#2DD4BF] transition-colors">
                  E-Commerce Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#2DD4BF] transition-colors">
                  Custom Software &amp; APIs
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#2DD4BF] transition-colors">
                  UI/UX Design &amp; Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#2DD4BF] shrink-0" />
                <a href="tel:+917522957617" className="hover:text-[#2DD4BF] transition-colors">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#2DD4BF] shrink-0" />
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="hover:text-[#2DD4BF] transition-colors break-all"
                >
                  {BUSINESS_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#25D366] shrink-0" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#2DD4BF] transition-colors"
                >
                  WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} SS TechVision. All rights reserved.</p>
          <p>Turning Vision Into Technology.</p>
        </div>
      </div>
    </footer>
  );
}
