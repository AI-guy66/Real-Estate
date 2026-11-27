import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  EMBK_NEIGHBORHOODS,
  PROPERTIES,
  TESTIMONIALS,
  PropertyCategory,
  PropertyListingType,
} from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PageId } from '../components/Navbar';

export interface SearchFilters {
  purpose: 'all' | PropertyListingType;
  neighborhood: string;
  category: 'all' | PropertyCategory;
  priceRange: string;
  bedrooms: string;
}

interface HomePageProps {
  onNavigate: (page: PageId, options?: { contactInterest?: string }) => void;
  onSearchListings: (filters: SearchFilters) => void;
  onSelectProperty: (propertyId: string) => void;
}

const PROOF_METRICS = [
  { value: '180+', label: 'Verified titles & leases closed across Embakasi' },
  { value: '48 hrs', label: 'Average turnaround for accompanied rental viewings' },
  { value: '96%', label: 'Average occupancy across managed landlord units' },
  { value: '12 yrs', label: 'Dedicated focus on Nairobi’s eastern corridor' },
];

const WHY_TSAVO = [
  {
    number: '01',
    title: 'Registry-Verified Titles',
    body: 'Every house and plot for sale undergoes official Nairobi Lands Registry and Ardhisasa verification before we invite you for a viewing.',
  },
  {
    number: '02',
    title: 'Clear KES Pricing',
    body: 'All sale prices, monthly rents, service charges, and deposit terms are quoted upfront in Kenyan Shillings with zero hidden fees.',
  },
  {
    number: '03',
    title: 'True Embakasi Insight',
    body: 'We work daily in Nyayo Estate, Fedha, Tassia, Utawala, and Imara Daima—giving you honest advice on water reliability, schools, and commutes.',
  },
  {
    number: '04',
    title: 'Guided Closing & Leases',
    body: 'Whether you are a first-time buyer applying for a SACCO mortgage or a student signing a one-bedroom lease, we walk every step with you.',
  },
];

export function HomePage({
  onNavigate,
  onSearchListings,
  onSelectProperty,
}: HomePageProps) {
  const [neighborhood, setNeighborhood] = useState('all');
  const [category, setCategory] = useState<'all' | PropertyCategory>('all');
  const [priceRange, setPriceRange] = useState('all');
  const [bedrooms, setBedrooms] = useState('all');

  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 3);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchListings({
      purpose: 'all',
      neighborhood,
      category,
      priceRange,
      bedrooms,
    });
  };

  return (
    <div>
      {/* 1. Hero Section with Dominant Architectural Image & Integrated Search Bar */}
      <section className="relative bg-[#0B1D33] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/src/assets/images/hero_embakasi_residence_1795789466331.jpg"
            alt="Modern residential estate in Embakasi, Nairobi at golden hour"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071322]/90 via-[#0B1D33]/80 to-[#0B1D33]/45"
          />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#D4A853] mb-3">
              Embakasi, Nairobi · Sales, Rentals & Land
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold text-white leading-[1.12] tracking-tight [text-wrap:balance]">
              Find your next home or investment in Embakasi.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Tsavo connects first-time buyers, families, investors, and tenants with verified apartments, maisonettes, and plots across Nyayo Estate, Fedha, Tassia, Utawala, and Imara Daima.
            </p>
          </div>

          {/* Interactive Property Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            aria-label="Search Embakasi properties"
            className="mt-10 bg-white rounded-lg p-4 sm:p-5 shadow-lg border border-slate-200"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
              <div>
                <label
                  htmlFor="hero-location"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Location
                </label>
                <select
                  id="hero-location"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full h-11 px-3 text-sm text-[#0B1D33] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                >
                  <option value="all">All Embakasi Areas</option>
                  {EMBK_NEIGHBORHOODS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-type"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id="hero-type"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as 'all' | PropertyCategory)}
                  className="w-full h-11 px-3 text-sm text-[#0B1D33] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                >
                  <option value="all">Any Type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="House">Maisonette / Bungalow</option>
                  <option value="Land">Land / Plot</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-price"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Price Range (KES)
                </label>
                <select
                  id="hero-price"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full h-11 px-3 text-sm text-[#0B1D33] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                >
                  <option value="all">Any Price</option>
                  <option value="rent-under-50k">Rent: Under KES 50,000/mo</option>
                  <option value="sale-under-10m">Buy: Under KES 10M</option>
                  <option value="sale-10m-20m">Buy: KES 10M – 20M</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-beds"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Bedrooms
                </label>
                <select
                  id="hero-beds"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full h-11 px-3 text-sm text-[#0B1D33] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                >
                  <option value="all">Any Bedrooms</option>
                  <option value="1">1+ Bedroom</option>
                  <option value="2">2+ Bedrooms</option>
                  <option value="3">3+ Bedrooms</option>
                  <option value="4">4+ Bedrooms</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-11 px-5 inline-flex items-center justify-center gap-2 bg-[#0B1D33] text-white text-sm font-semibold rounded-md hover:bg-[#132C4A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Search className="w-4 h-4 shrink-0" />
                  <span>Search Properties</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Featured Listings */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
              Featured Properties
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1D33]">
              Selected Homes Across Embakasi
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('listings')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D33] hover:text-[#8F641B] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>View all listings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      </section>

      {/* 3. Why Choose Tsavo + Claim-to-Proof Metrics */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
              Why Choose Tsavo
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1D33] [text-wrap:balance]">
              Local Embakasi expertise backed by clean paperwork.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Buying, renting, or entrusting a rental block shouldn’t involve guesswork. Every transaction with Tsavo follows clear verification and realistic local valuation.
            </p>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y border-slate-200">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#0B1D33] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm text-slate-600 leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Editorial Numbered Pillars */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_TSAVO.map((item) => (
              <div key={item.number}>
                <p className="text-xs font-semibold text-[#8F641B] tabular-nums">
                  {item.number}.
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#0B1D33]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Client Testimonials (Adjacent to Proof Claims) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
            Client Stories
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1D33]">
            Trusted by Homeowners & Landlords
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
            >
              <blockquote className="text-sm text-slate-700 leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-slate-100">
                <p className="text-sm font-semibold text-[#0B1D33]">{item.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {item.role} · {item.neighborhood}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5. Contact Call-To-Action */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="bg-[#0B1D33] rounded-lg px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              Ready to schedule a viewing or value your Embakasi property?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Speak directly with our Embakasi advisory team at Fedha Road Commercial Arcade or book an accompanied tour this week.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] bg-[#D4A853] text-[#0B1D33] text-sm font-bold rounded-md hover:bg-[#c59842] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
