import { ArrowUpRight } from 'lucide-react';
import { Property, formatKes } from '../data/properties';
import { ImageWithFallback } from './ImageWithFallback';

interface PropertyCardProps {
  property: Property;
  onSelect: (propertyId: string) => void;
}

export function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const purposeLabel = property.purpose === 'sale' ? 'For Sale' : 'For Rent';

  return (
    <article className="group bg-white border border-slate-200 rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#0B1D33]/40 flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(property.id)}
        className="text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D33]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
          <ImageWithFallback
            src={property.images[0]}
            alt={`${property.title} in ${property.locationLabel}`}
            fallbackTitle={property.title}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-5 flex-1 flex flex-col">
          {/* Unboxed typographic kicker — zero pill clutter */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#8F641B]">
            <span>{purposeLabel}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-600 truncate">{property.locationLabel}</span>
          </div>

          <h3 className="mt-2 font-display text-lg font-semibold text-[#0B1D33] leading-snug group-hover:text-[#1D3E66] transition-colors">
            {property.title}
          </h3>

          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
            {property.shortSummary}
          </p>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-baseline justify-between gap-4">
            <div className="tabular-nums">
              <span className="text-lg font-bold text-[#0B1D33]">
                {formatKes(property.priceKes)}
              </span>
              {property.priceSuffix && (
                <span className="text-xs font-normal text-slate-500 ml-1">
                  {property.priceSuffix}
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1D33] whitespace-nowrap shrink-0">
              View
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          {/* Unboxed numeric property specs */}
          <div className="mt-3 flex items-center gap-2.5 text-xs text-slate-500 tabular-nums">
            {property.category !== 'Land' ? (
              <>
                <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
                <span aria-hidden="true">·</span>
                <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
                <span aria-hidden="true">·</span>
                <span>{property.sizeLabel}</span>
              </>
            ) : (
              <>
                <span>Land Plot</span>
                <span aria-hidden="true">·</span>
                <span>{property.sizeLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Freehold</span>
              </>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
