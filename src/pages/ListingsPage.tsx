import { RotateCcw } from 'lucide-react';
import {
  EMBK_NEIGHBORHOODS,
  PROPERTIES,
  PropertyCategory,
  PropertyListingType,
} from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { SearchFilters } from './HomePage';

interface ListingsPageProps {
  filters: SearchFilters;
  onUpdateFilters: (next: SearchFilters) => void;
  onSelectProperty: (propertyId: string) => void;
}

export function ListingsPage({
  filters,
  onUpdateFilters,
  onSelectProperty,
}: ListingsPageProps) {
  const matchesPrice = (priceKes: number, purpose: PropertyListingType, range: string) => {
    if (range === 'all') return true;
    if (range === 'rent-under-50k') return purpose === 'rent' && priceKes <= 50000;
    if (range === 'sale-under-10m') return purpose === 'sale' && priceKes < 10000000;
    if (range === 'sale-10m-20m')
      return purpose === 'sale' && priceKes >= 10000000 && priceKes <= 20000000;
    return true;
  };

  const filtered = PROPERTIES.filter((property) => {
    if (filters.purpose !== 'all' && property.purpose !== filters.purpose) return false;
    if (filters.neighborhood !== 'all' && property.neighborhood !== filters.neighborhood)
      return false;
    if (filters.category !== 'all' && property.category !== filters.category) return false;
    if (!matchesPrice(property.priceKes, property.purpose, filters.priceRange)) return false;
    if (filters.bedrooms !== 'all') {
      const minBeds = Number(filters.bedrooms);
      if (property.bedrooms < minBeds) return false;
    }
    return true;
  });

  const hasActiveFilter =
    filters.purpose !== 'all' ||
    filters.neighborhood !== 'all' ||
    filters.category !== 'all' ||
    filters.priceRange !== 'all' ||
    filters.bedrooms !== 'all';

  const resetFilters = () => {
    onUpdateFilters({
      purpose: 'all',
      neighborhood: 'all',
      category: 'all',
      priceRange: 'all',
      bedrooms: 'all',
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
          Embakasi Property Catalog
        </p>
        <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0B1D33]">
          Properties for Sale & Rent
        </h1>
        <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
          Browse verified homes, apartments, rentals, and surveyed plots across Embakasi, Nairobi. All prices are shown in Kenyan Shillings (KES).
        </p>
      </div>

      {/* Interactive Filter Controls */}
      <div className="mt-8 bg-white border border-slate-200 rounded-lg p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          {/* Segmented Buy / Rent / All buttons */}
          <div
            role="group"
            aria-label="Filter by listing purpose"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md self-start"
          >
            {(
              [
                { value: 'all', label: 'All Listings' },
                { value: 'sale', label: 'Buy' },
                { value: 'rent', label: 'Rent' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => onUpdateFilters({ ...filters, purpose: tab.value })}
                className={`px-4 py-2 min-h-[38px] text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  filters.purpose === tab.value
                    ? 'bg-[#0B1D33] text-white'
                    : 'text-slate-700 hover:text-[#0B1D33]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Showing {filtered.length} of {PROPERTIES.length} properties
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1D33] hover:text-[#8F641B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div>
            <label
              htmlFor="filter-location"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Neighborhood
            </label>
            <select
              id="filter-location"
              value={filters.neighborhood}
              onChange={(e) =>
                onUpdateFilters({ ...filters, neighborhood: e.target.value })
              }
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
              htmlFor="filter-type"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Property Type
            </label>
            <select
              id="filter-type"
              value={filters.category}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  category: e.target.value as 'all' | PropertyCategory,
                })
              }
              className="w-full h-11 px-3 text-sm text-[#0B1D33] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
            >
              <option value="all">All Property Types</option>
              <option value="Apartment">Apartment</option>
              <option value="House">Maisonette / Bungalow</option>
              <option value="Land">Land / Plot</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-price"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Price Range (KES)
            </label>
            <select
              id="filter-price"
              value={filters.priceRange}
              onChange={(e) =>
                onUpdateFilters({ ...filters, priceRange: e.target.value })
              }
              className="w-full h-11 px-3 text-sm text-[#0B1D33] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
            >
              <option value="all">Any Price</option>
              <option value="rent-under-50k">Rent: Up to KES 50,000 / mo</option>
              <option value="sale-under-10m">Buy: Under KES 10,000,000</option>
              <option value="sale-10m-20m">Buy: KES 10M – 20M</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-bedrooms"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Bedrooms
            </label>
            <select
              id="filter-bedrooms"
              value={filters.bedrooms}
              onChange={(e) =>
                onUpdateFilters({ ...filters, bedrooms: e.target.value })
              }
              className="w-full h-11 px-3 text-sm text-[#0B1D33] bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
            >
              <option value="all">Any Bedrooms</option>
              <option value="1">1+ Bedroom</option>
              <option value="2">2+ Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 bg-white border border-slate-200 rounded-lg p-12 text-center">
          <h2 className="font-display text-xl font-bold text-[#0B1D33]">
            No properties match those filters
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
            Try expanding your price range or clearing a neighborhood filter to see all available homes and plots in Embakasi.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] bg-[#0B1D33] text-white text-sm font-semibold rounded-md hover:bg-[#132C4A] transition-colors cursor-pointer"
          >
            Show All Listings
          </button>
        </div>
      )}
    </div>
  );
}
