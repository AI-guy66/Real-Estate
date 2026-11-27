import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/properties';
import { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId, options?: { contactInterest?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1D33] text-slate-300 border-t border-[#1D3E66]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Mission */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-bold text-white tracking-tight cursor-pointer"
            >
              Tsavo
            </button>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-xs">
              Helping first-time buyers, families, investors, and tenants navigate Embakasi real estate with verified titles and clear pricing.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Tsavo on Facebook"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#D4A853] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Tsavo on Instagram"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#D4A853] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Tsavo on LinkedIn"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#D4A853] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#D4A853] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('listings')}
                  className="hover:text-[#D4A853] transition-colors cursor-pointer"
                >
                  Property Listings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#D4A853] transition-colors cursor-pointer"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#D4A853] transition-colors cursor-pointer"
                >
                  About Tsavo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#D4A853] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Areas Served */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">Embakasi Areas</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>Nyayo Estate</li>
              <li>Fedha Estate</li>
              <li>Tassia & Pipeline</li>
              <li>Utawala & Mihang’o</li>
              <li>Imara Daima & Southfield</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">Office & Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A853] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4A853] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4A853] shrink-0" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} {BUSINESS_INFO.legalName} All rights reserved.</p>
          <p>Embakasi, Nairobi · Kenya</p>
        </div>
      </div>
    </footer>
  );
}
