import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/properties';
import { PageId } from '../components/Navbar';

interface ServicesPageProps {
  onNavigate: (page: PageId, options?: { contactInterest?: string }) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
          Our Services
        </p>
        <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0B1D33] [text-wrap:balance]">
          End-to-end real estate services across Embakasi, Nairobi.
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          From buying your first family home or verified 50×100 plot to managing multi-unit apartment blocks, every service is structured for transparency and measurable peace of mind.
        </p>
      </div>

      {/* Editorial Numbered Service Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((service, index) => (
          <article
            key={service.number}
            className={`bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between ${
              index === 0 ? 'md:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#8F641B] tabular-nums">
                  {service.number}. Service
                </span>
                <span className="text-xs text-slate-500">
                  For {service.audience}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold text-[#0B1D33]">
                {service.title}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {service.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-100">
                {service.deliverables.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                  >
                    <Check className="w-4 h-4 text-[#8F641B] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate('contact', { contactInterest: service.interestKey })
                }
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D33] hover:text-[#8F641B] transition-colors cursor-pointer min-h-[40px]"
              >
                <span>Inquire about {service.title.toLowerCase()}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Consultation Callout */}
      <div className="mt-14 bg-[#0B1D33] rounded-lg px-6 py-10 sm:px-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-bold text-white">
            Own an apartment or plot in Embakasi?
          </h2>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Request a free market valuation or speak to Brian and David about full-service rental management.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact', { contactInterest: 'Selling' })}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#D4A853] text-[#0B1D33] text-sm font-bold rounded-md hover:bg-[#c59842] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
        >
          <span>List Your Property</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
